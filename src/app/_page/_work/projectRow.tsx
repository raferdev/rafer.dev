import { ArrowUpRight } from 'lucide-react'

import type { Project, Ui } from '@/config/content'
import { trackable } from '@/lib/analytics'
import { Mockup } from '@/components/Mockups'
import { SectionLabel } from '@/components/SectionLabel'
import { Sketch } from '@/components/Sketch'

import { StackColumn } from '../_shared/stackColumn'

type ProjectRowProps = {
  project: Project
  ui: Pick<Ui, 'newTab' | 'stack'>
}

const ProjectRow = ({ project, ui }: ProjectRowProps) => {
  const { index, title, subtitle, status, links, details } = project

  return (
    <li className="grid gap-x-12 gap-y-8 py-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <SectionLabel index={index}>{subtitle}</SectionLabel>
        <h3 className="mt-2 font-hand text-[2.0625rem] font-bold leading-[2.375rem] text-ink-soft">
          {title}
        </h3>
        {status && (
          <p className="font-hand text-[1.375rem] leading-tight text-ink-subtle">
            {status}
          </p>
        )}

        <dl className="mt-4 max-w-xl space-y-3 font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
          {details.map(({ label, text }) => (
            <div key={label}>
              <dt className="inline font-bold">{label}:</dt>{' '}
              <dd className="inline">{text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4">
          <StackColumn label={ui.stack} stack={project.stack} />
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-sans text-lg font-bold">
          {links.map((link, position) => (
            <li key={link.id} className="relative pb-2">
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                {...trackable('select_content', {
                  content_type: 'project',
                  content_id: link.id,
                })}
                className="inline-flex items-center gap-1 text-pen hover:text-ink"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                <span className="sr-only">
                  {' '}
                  {title} {ui.newTab}
                </span>
              </a>
              {position === 0 && (
                <Sketch
                  name="pencil-dash"
                  className="absolute bottom-0 left-0 h-[0.8rem] w-full"
                />
              )}
            </li>
          ))}
        </ul>
      </div>

      <Mockup
        type={project.mockup}
        className="max-w-sm -rotate-1 self-center lg:justify-self-end"
      />
    </li>
  )
}

export { ProjectRow }
