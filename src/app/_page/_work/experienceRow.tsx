import { ArrowUpRight } from 'lucide-react'

import type { Experience } from '@/config/content'
import { trackable } from '@/lib/analytics'
import { Sketch } from '@/components/Sketch'

import { StackColumn } from '../_shared/stackColumn'

type ExperienceRowProps = {
  item: Experience
  stackLabel: string
  newTab: string
}

const ExperienceRow = ({ item, stackLabel, newTab }: ExperienceRowProps) => (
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
      {item.links && (
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-sans text-lg font-bold">
          {item.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                {...trackable('select_content', {
                  content_type: 'profile',
                  content_id: link.id,
                })}
                className="inline-flex items-center gap-1 text-pen decoration-ink-subtle decoration-1 underline-offset-[6px] hover:underline"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                <span className="sr-only"> {newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>

    <div className="lg:pt-3">
      <StackColumn label={stackLabel} stack={item.stack} note={item.note} />
    </div>
  </li>
)

export { ExperienceRow }
