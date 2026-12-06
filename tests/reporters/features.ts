import fs from 'node:fs'
import path from 'node:path'
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
} from '@playwright/test/reporter'

import { FEATURE_ORDER, featureOfFile } from '../features'

type Outcome = ReturnType<TestCase['outcome']>
type Device = 'desktop' | 'mobile'

type Row = {
  feature: string
  device: Device
  title: string
  file: string
  line: number
  outcome: Outcome
}

const DIR = 'reports'
const JSON_FILE = path.join(DIR, 'features.json')
const MD_FILE = path.join(DIR, 'features.md')

const featureOf = (test: TestCase) =>
  test.annotations.find(({ type }) => type === 'feature')?.description ??
  featureOfFile(test.location.file)

const deviceOf = (test: TestCase): Device =>
  /mobile/i.test(test.parent.project()?.name ?? '') ? 'mobile' : 'desktop'

const cell = (rows: Row[]) => {
  const ran = rows.filter(({ outcome }) => outcome !== 'skipped')
  if (rows.length === 0) return '—'
  if (ran.length === 0) return '⏭️ pulado'
  const failed = ran.filter(({ outcome }) => outcome === 'unexpected').length
  const flaky = ran.filter(({ outcome }) => outcome === 'flaky').length
  if (failed) return `❌ ${failed} de ${ran.length} falharam`
  if (flaky) return `⚠️ ${ran.length} ok, ${flaky} instável`
  return `✅ ${ran.length} ok`
}

const escape = (text: string) =>
  text.replace(/[\\|`*_<>[\]]/g, (char) => `\\${char}`)

export const render = (rows: Row[], title: string) => {
  const features = FEATURE_ORDER.filter((name) =>
    rows.some(({ feature }) => feature === name)
  )
  const failed = rows.filter(({ outcome }) => outcome === 'unexpected')
  const flaky = rows.filter(({ outcome }) => outcome === 'flaky')
  const ran = rows.filter(({ outcome }) => outcome !== 'skipped')
  const broken = features.filter((name) =>
    failed.some(({ feature }) => feature === name)
  )

  const lines = [`## ${title}`, '']
  lines.push(
    broken.length
      ? `❌ **${failed.length} teste(s) falharam em: ${broken.join(
          ', '
        )}.** O deploy para produção fica bloqueado.`
      : `✅ **${ran.length} testes passaram em ${features.length} features.**`
  )
  if (flaky.length)
    lines.push(
      '',
      `⚠️ ${flaky.length} teste(s) só passaram na segunda tentativa. Não bloqueiam, mas merecem atenção.`
    )
  lines.push('', '| Feature | Computador | Celular |', '| --- | --- | --- |')
  for (const name of features) {
    const of = (device: Device) =>
      cell(rows.filter((row) => row.feature === name && row.device === device))
    lines.push(`| ${name} | ${of('desktop')} | ${of('mobile')} |`)
  }

  const details = (label: string, list: Row[]) => {
    if (!list.length) return
    lines.push('', `<details open><summary>${label}</summary>`, '')
    for (const row of list)
      lines.push(
        `- **${row.feature}** (${
          row.device === 'mobile' ? 'celular' : 'computador'
        }): ${escape(row.title)} — \`${row.file}:${row.line}\``
      )
    lines.push('', '</details>')
  }
  details('Falharam', failed)
  details('Instáveis', flaky)

  return lines.join('\n') + '\n'
}

class FeatureReporter implements Reporter {
  private suite?: Suite

  onBegin(_config: FullConfig, suite: Suite) {
    this.suite = suite
  }

  onEnd(_result: FullResult) {
    if (!this.suite) return

    const rows: Record<string, Row> =
      process.env.FEATURE_REPORT_APPEND && fs.existsSync(JSON_FILE)
        ? JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'))
        : {}

    for (const test of this.suite.allTests()) {
      rows[test.id] = {
        feature: featureOf(test),
        device: deviceOf(test),
        title: test.titlePath().slice(3).join(' › '),
        file: path.relative(process.cwd(), test.location.file),
        line: test.location.line,
        outcome: test.outcome(),
      }
    }

    const markdown = render(
      Object.values(rows),
      process.env.FEATURE_REPORT_TITLE ?? 'Testes regressivos por feature'
    )
    fs.mkdirSync(DIR, { recursive: true })
    fs.writeFileSync(JSON_FILE, JSON.stringify(rows, null, 2))
    fs.writeFileSync(MD_FILE, markdown)
    console.log(`\n${markdown}`)
  }

  printsToStdio() {
    return false
  }
}

export default FeatureReporter
