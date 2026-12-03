import { cn } from '@/utils/cn'
import {
  ArrowUpRight,
  GitMerge,
  GitPullRequestClosed,
  MessagesSquare,
} from 'lucide-react'

import { Contribution, getContent, Ui } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'
import { Sketch } from '@/components/Sketch'

import { SectionHeader } from '../_shared/sectionHeader'

const external = { target: '_blank', rel: 'noreferrer' }

const NewTab = ({ text }: { text: string }) => (
  <span className="sr-only"> {text}</span>
)

type StatusProps = Pick<Contribution, 'status'> & {
  labels: Pick<Ui, 'merged' | 'prClosed'>
}

const Status = ({ status, labels }: StatusProps) => {
  const merged = status === 'merged'
  const Icon = merged ? GitMerge : GitPullRequestClosed

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-sans text-base',
        merged ? 'text-ink-soft' : 'text-ink-subtle line-through'
      )}
    >
      <Icon aria-hidden="true" size={15} strokeWidth={1.5} />
      {merged ? labels.merged : labels.prClosed}
    </span>
  )
}

type ContributionItemProps = {
  item: Contribution
  ui: Pick<Ui, 'merged' | 'prClosed' | 'newTab'>
}

const ContributionItem = ({ item, ui }: ContributionItemProps) => (
  <li className="py-5 pl-8 first:pt-0">
    <div className="relative flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <Sketch
        name="list-marks"
        className="absolute -left-8 top-3 h-4 w-[1.375rem] object-cover object-top"
      />
      <h3 className="font-hand text-[2.0625rem] font-bold leading-[2.375rem] text-ink-soft">
        {item.project}
      </h3>
      <span className="font-hand text-[1.625rem] leading-none text-ink-subtle">
        {item.org}
      </span>
      <Status status={item.status} labels={ui} />
    </div>
    <p className="mt-1 max-w-xl font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
      {item.summary}
    </p>
    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-sans text-lg font-bold">
      {item.links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            {...external}
            {...trackable('select_content', {
              content_type: 'contribution',
              content_id: link.id,
            })}
            className="inline-flex items-center gap-1 text-pen decoration-ink-subtle decoration-1 underline-offset-[6px] hover:underline"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
            <NewTab text={ui.newTab} />
          </a>
        </li>
      ))}
    </ul>
  </li>
)

const OpenSourceSection = ({ locale }: { locale: Locale }) => {
  const { work, ui } = getContent(locale)
  const { openSource } = work

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      data-ga-section="open-source"
    >
      <Container>
        <SectionHeader
          id="open-source-title"
          index="02"
          label={openSource.label}
          title={openSource.title}
          intro={openSource.intro}
        />

        <div className="relative grid gap-12 py-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <Sketch
            name="crumbs"
            className="absolute bottom-0 left-1/3 hidden lg:block"
          />
          <ul>
            {openSource.contributions.map((item) => (
              <ContributionItem key={item.id} item={item} ui={ui} />
            ))}
          </ul>

          <div className="lg:pt-2">
            <div>
              <h3 className="font-sans text-lg font-bold text-pen">
                <a
                  href={openSource.answers.profile}
                  {...external}
                  {...trackable('select_content', {
                    content_type: 'profile',
                    content_id: 'stackoverflow',
                  })}
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <MessagesSquare
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.5}
                  />
                  {openSource.answers.label}
                  <NewTab text={ui.newTab} />
                </a>
              </h3>
              <p className="mt-1 font-hand text-[1.625rem] leading-tight text-ink-subtle">
                {openSource.answers.summary}
              </p>
              <ul className="mt-5 space-y-3 font-sans text-lg leading-[1.5]">
                {openSource.answers.items.map((answer) => (
                  <li key={answer.id}>
                    <a
                      href={answer.href}
                      {...external}
                      {...trackable('select_content', {
                        content_type: 'answer',
                        content_id: answer.id,
                      })}
                      className="text-ink-soft transition-colors hover:text-pen"
                    >
                      {answer.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        strokeWidth={1.75}
                        className="ml-1 inline-block text-ink-subtle"
                      />
                      <NewTab text={ui.newTab} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export { OpenSourceSection }
