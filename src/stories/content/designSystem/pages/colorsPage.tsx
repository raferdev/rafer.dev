import { useEffect, useState } from 'react'
import { Docs } from '@/stories/components/Docs'

const { Header, Content } = Docs

type Token = { name: string; utility: string; use: string }

// The "Folha viva" palette from global.css. Values are read live, so they follow the Theme toolbar.
const groups: { title: string; tokens: Token[] }[] = [
  {
    title: 'Paper',
    tokens: [
      {
        name: '--paper',
        utility: 'bg-paper',
        use: 'The sheet: page background',
      },
      {
        name: '--paper-card',
        utility: 'bg-paper-card',
        use: 'Cards, inputs, inline code',
      },
      {
        name: '--line',
        utility: 'border-line',
        use: 'Rules, borders, dashed dividers',
      },
    ],
  },
  {
    title: 'Ink',
    tokens: [
      { name: '--ink', utility: 'text-ink', use: 'Headings and strong text' },
      { name: '--ink-soft', utility: 'text-ink-soft', use: 'Running text' },
      {
        name: '--ink-subtle',
        utility: 'text-ink-subtle',
        use: 'Labels, dates, hints',
      },
      {
        name: '--pen',
        utility: 'text-pen',
        use: 'Links, focus rings, selection',
      },
      {
        name: '--signal',
        utility: 'text-signal',
        use: 'The "now" dot and live status',
      },
    ],
  },
]

const shadows = [
  { name: '--ink-ghost', use: 'Faint offset copy left on the paper' },
  { name: '--ink-lift', use: 'Soft shadow under all text' },
  { name: '--ink-lift-high', use: 'Lifted ink on hover (.ink-lift)' },
]

const tokenNames = [
  ...groups.flatMap((group) => group.tokens.map((token) => token.name)),
  ...shadows.map((shadow) => shadow.name),
]

const useTokenValues = (names: string[]) => {
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement)
      setValues(
        Object.fromEntries(
          names.map((name) => [name, style.getPropertyValue(name).trim()])
        )
      )
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [names])

  return values
}

const Swatch = ({ token, value }: { token: Token; value?: string }) => (
  <li className="!m-0 flex items-center gap-4">
    <span
      className="h-14 w-14 shrink-0 rounded-md border border-line shadow-sm"
      style={{ backgroundColor: `hsl(var(${token.name}))` }}
    />
    <span className="flex min-w-0 flex-col">
      <span className="font-mono text-meta font-bold text-ink">
        {token.utility}
      </span>
      <span className="font-sans text-meta text-ink-subtle">{token.use}</span>
      <span className="font-mono text-[0.75rem] text-ink-subtle">
        {token.name}: {value ? `hsl(${value})` : '…'}
      </span>
    </span>
  </li>
)

const ColorsThemePage = () => {
  const values = useTokenValues(tokenNames)

  return (
    <div className="sb-unstyled flex flex-col gap-14">
      <div className="flex flex-col gap-3">
        <Header.Title>Colors</Header.Title>
        <Header.SubTitle>
          Graphite ink on warm paper. Switch the Theme toolbar to see the dark
          sheet; every value here is read from the page.
        </Header.SubTitle>
      </div>

      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-6">
          <Content.Topic>{group.title}</Content.Topic>
          <ul className="!m-0 grid !list-none gap-6 !p-0 md:grid-cols-2">
            {group.tokens.map((token) => (
              <Swatch
                key={token.name}
                token={token}
                value={values[token.name]}
              />
            ))}
          </ul>
        </section>
      ))}

      <section className="flex flex-col gap-6">
        <Content.Topic>Texture and shadow</Content.Topic>
        <Content.Paragraph>
          The sheet is <code className="font-mono text-meta">.paper</code>: the
          paper color plus two seamless grain tiles (fine grain and soft
          clouding). Text floats on it with the shadows below.
        </Content.Paragraph>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex h-40 items-end rounded-md border border-line bg-paper p-4">
            <span className="font-sans text-meta text-ink-subtle">
              bg-paper, flat
            </span>
          </div>
          <div className="paper flex h-40 items-end rounded-md border border-line p-4">
            <span className="font-sans text-meta text-ink-subtle">
              .paper, with grain
            </span>
          </div>
        </div>
        <ul className="!m-0 grid !list-none gap-6 !p-0 md:grid-cols-3">
          {shadows.map((shadow) => (
            <li key={shadow.name} className="!m-0 flex flex-col gap-1">
              <span
                className="font-hand text-title font-bold text-ink"
                style={{ textShadow: `var(${shadow.name})` }}
              >
                ink
              </span>
              <span className="font-mono text-meta font-bold text-ink">
                {shadow.name}
              </span>
              <span className="font-sans text-meta text-ink-subtle">
                {shadow.use}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export { ColorsThemePage }
