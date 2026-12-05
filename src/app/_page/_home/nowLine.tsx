import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'

const NowLine = ({ locale }: { locale: Locale }) => {
  const { home, work } = getContent(locale)
  const [current] = work.experience.items

  return (
    <p className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-body text-ink-soft">
      <span className="inline-flex items-center gap-2 font-bold text-ink-subtle">
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full bg-signal"
        />
        {home.now.label}
      </span>
      <span>
        {current.role} {home.now.at}{' '}
        <span className="font-bold text-ink">{current.company}</span>
      </span>
    </p>
  )
}

export { NowLine }
