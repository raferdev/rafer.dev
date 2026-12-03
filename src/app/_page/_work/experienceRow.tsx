import type { Experience } from '@/config/content'
import { Sketch } from '@/components/Sketch'

import { StackColumn } from '../_shared/stackColumn'

type ExperienceRowProps = {
  item: Experience
  stackLabel: string
}

const ExperienceRow = ({ item, stackLabel }: ExperienceRowProps) => (
  <li className="relative grid gap-x-10 gap-y-4 py-6 lg:grid-cols-[8.5rem_minmax(0,1fr)_minmax(0,15rem)]">
    <span
      aria-hidden="true"
      className="absolute -left-12 top-2.5 h-28 w-[35px] overflow-hidden sm:-left-14"
    >
      <Sketch name="timeline" className="h-[211px] w-[35px]" />
    </span>
    <div className="pt-2.5 font-sans leading-6">
      <p className="text-[1.0625rem] font-bold text-ink-subtle">
        {item.period}
      </p>
      <p className="text-base text-ink-subtle">{item.company}</p>
    </div>

    <div>
      <h3 className="font-hand text-[2.0625rem] font-bold leading-[2.375rem] text-ink-soft">
        {item.role}
      </h3>
      <p className="mt-0.5 font-sans text-base text-ink-subtle">
        {item.context}
      </p>
      <ul className="mt-3 max-w-2xl space-y-1.5 font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
        {item.summary.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>

    <div className="lg:pt-3">
      <StackColumn label={stackLabel} stack={item.stack} note={item.note} />
    </div>
  </li>
)

export { ExperienceRow }
