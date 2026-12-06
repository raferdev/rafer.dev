import { Docs } from '@/stories/components/Docs'

const { Header, Content } = Docs

// Mirrors theme.extend.fontSize in tailwind.config.ts: the only five sizes on the site.
const scale = [
  {
    token: 'display',
    size: 'clamp(2.5rem, 2rem + 2vw, 3.25rem)',
    px: '40–52px',
    leading: '1.05',
    use: 'Page titles and the hero line',
    className: 'font-hand text-display font-bold',
  },
  {
    token: 'title',
    size: '2.125rem',
    px: '34px',
    leading: '1.1',
    use: 'Section headings, the rafer.dev wordmark',
    className: 'font-hand text-title font-bold',
  },
  {
    token: 'lead',
    size: '1.25rem',
    px: '20px',
    leading: '1.5',
    use: 'Intros, sub-headings, margin notes',
    className: 'font-sans text-lead',
  },
  {
    token: 'body',
    size: '1.0625rem',
    px: '17px',
    leading: '1.65',
    use: 'Running text and blog posts',
    className: 'font-sans text-body',
  },
  {
    token: 'meta',
    size: '0.875rem',
    px: '14px',
    leading: '1.5',
    use: 'Labels, dates, buttons, code',
    className: 'font-sans text-meta',
  },
]

const families = [
  {
    name: 'Kalam',
    variable: '--font-sans',
    utility: 'font-sans',
    role: 'Body text, labels and UI',
    weights: [300, 400, 700],
    className: 'font-sans',
  },
  {
    name: 'Caveat',
    variable: '--font-hand',
    utility: 'font-hand',
    role: 'Titles and handwritten notes',
    weights: [400, 600, 700],
    className: 'font-hand',
  },
  {
    name: 'JetBrains Mono',
    variable: '--font-mono',
    utility: 'font-mono',
    role: 'Code, numbers in lists',
    weights: [400, 500, 700],
    className: 'font-mono',
  },
]

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded border border-line bg-paper-card px-1.5 py-0.5 font-mono text-meta text-ink [text-shadow:none]">
    {children}
  </code>
)

const TypographyPage = () => (
  <div className="sb-unstyled flex flex-col gap-14">
    <div className="flex flex-col gap-3">
      <Header.Title>Typography</Header.Title>
      <Header.SubTitle>
        Three hands and five sizes. Everything on the site uses one of the
        tokens below, through Tailwind (<Code>text-meta</Code> …{' '}
        <Code>text-display</Code>), never a raw size.
      </Header.SubTitle>
    </div>

    <section className="flex flex-col gap-6">
      <Content.Topic>Type scale</Content.Topic>
      <ol className="!m-0 !list-none divide-y divide-dashed divide-line !p-0">
        {scale.map(({ token, size, px, leading, use, className }) => (
          <li
            key={token}
            className="!m-0 grid grid-cols-1 items-baseline gap-2 py-5 md:grid-cols-[11rem_1fr]"
          >
            <div className="flex flex-col gap-1 font-sans text-meta text-ink-subtle">
              <span className="font-mono font-bold text-ink">text-{token}</span>
              <span>
                {px} · line {leading}
              </span>
              <span className="font-mono text-[0.75rem]">{size}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className={`${className} text-ink`}>
                Notes from a working notebook
              </span>
              <span className="font-sans text-meta text-ink-subtle">{use}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="flex flex-col gap-6">
      <Content.Topic>Families</Content.Topic>
      <div className="grid gap-6 md:grid-cols-3">
        {families.map(
          ({ name, variable, utility, role, weights, className }) => (
            <article
              key={name}
              className="flex flex-col gap-4 rounded-md border border-line bg-paper-card/70 p-5"
            >
              <header className="flex flex-col gap-1">
                <span
                  className={`${className} text-title leading-none text-ink`}
                >
                  {name}
                </span>
                <span className="font-sans text-meta text-ink-subtle">
                  {role}
                </span>
              </header>
              <div className="flex flex-wrap gap-2">
                <Code>{utility}</Code>
                <Code>{variable}</Code>
              </div>
              <ul className="!m-0 flex !list-none flex-col gap-1 !p-0">
                {weights.map((weight) => (
                  <li
                    key={weight}
                    className={`${className} !m-0 text-lead text-ink`}
                    style={{ fontWeight: weight }}
                  >
                    {weight} · Aa Bb Cc 0123
                  </li>
                ))}
              </ul>
            </article>
          )
        )}
      </div>
    </section>

    <section className="flex flex-col gap-6">
      <Content.Topic>Floating ink</Content.Topic>
      <Content.Paragraph>
        Text sits slightly above the paper: a faint ghost on the sheet and a
        soft shadow under the letters, set on <Code>body</Code> with{' '}
        <Code>--ink-ghost</Code> and <Code>--ink-lift</Code>. Big lettering can
        add <Code>.graphite</Code> for a rough pencil edge. Code blocks drop the
        shadow so they stay crisp.
      </Content.Paragraph>
      <div className="grid gap-6 md:grid-cols-3">
        <figure className="!m-0 flex flex-col gap-2">
          <span className="font-hand text-title font-bold text-ink [text-shadow:none]">
            flat ink
          </span>
          <figcaption className="font-sans text-meta text-ink-subtle">
            text-shadow: none
          </figcaption>
        </figure>
        <figure className="!m-0 flex flex-col gap-2">
          <span className="font-hand text-title font-bold text-ink">
            floating ink
          </span>
          <figcaption className="font-sans text-meta text-ink-subtle">
            default on body
          </figcaption>
        </figure>
        <figure className="!m-0 flex flex-col gap-2">
          <span className="graphite font-hand text-title font-bold text-ink">
            graphite edge
          </span>
          <figcaption className="font-sans text-meta text-ink-subtle">
            .graphite
          </figcaption>
        </figure>
      </div>
    </section>
  </div>
)

export { TypographyPage }
