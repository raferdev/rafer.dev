import Link from 'next/link'

import { getContent } from '@/config/content'
import type { Proof } from '@/config/content/types'
import { Locale, paths } from '@/config/i18n'
import { Container } from '@/components/Container'
import { PencilCircle } from '@/components/PencilCircle'
import { SectionLabel } from '@/components/SectionLabel'
import { Sketch } from '@/components/Sketch'

import { NowLine } from './nowLine'
import { PortraitProof } from './portraitProof'

const Portrait = ({ alt, proof }: { alt: string; proof: Proof }) => (
  <figure className="relative mx-auto w-full max-w-[19rem] sm:max-w-[23.3rem] lg:mx-0 lg:-mt-6 lg:justify-self-end">
    <img
      src="/brand/charcoal-profile.webp"
      alt={alt}
      width={373}
      height={382}
      fetchPriority="high"
      className="charcoal aspect-[373/382] h-auto w-full object-cover"
    />
    <figcaption className="mt-4 flex justify-center">
      <PortraitProof proof={proof} className="ink-wander" />
    </figcaption>
  </figure>
)

const HeroSection = ({ locale }: { locale: Locale }) => {
  const { hero } = getContent(locale).home

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-x-clip">
      <Container className="grid gap-y-10 pb-10 pt-12 md:gap-y-14 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,23.3rem)] lg:gap-x-8">
        <div className="relative">
          <Sketch
            name="asterisk"
            className="absolute -left-[4.4rem] top-[3.4rem] hidden -rotate-[11deg] xl:block"
          />
          <Sketch
            name="rubbing-margin"
            className="absolute -left-20 top-[17rem] hidden xl:block"
          />

          <SectionLabel>
            {hero.name}, {hero.label}
          </SectionLabel>

          <h1 id="hero-title" className="graphite mt-5 font-hand text-ink">
            <span className="block text-display text-ink-soft">
              {hero.lines[0]}
            </span>{' '}
            <span className="relative block w-fit rotate-1 pb-3 text-display font-bold">
              {hero.lines[1]} {hero.highlight}
              <Sketch
                name="heavy-underline"
                className="absolute -bottom-2 left-2 h-4 w-full rotate-[0.8deg] sm:left-4 sm:h-6 sm:w-[113%]"
              />
            </span>
          </h1>

          <p className="mt-8 max-w-[37rem] font-sans text-lead text-ink-soft">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-16 gap-y-4">
            <Link
              href={paths[locale].work}
              className="pencil-trigger group relative -ml-3 inline-flex h-[4.875rem] w-[16.75rem] items-center justify-center rounded-full font-sans text-body font-bold text-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen sm:-ml-11"
            >
              <PencilCircle
                drawn
                className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]"
              />
              <span className="ink-lift relative">{hero.cta}</span>
            </Link>
            <p className="font-sans text-meta text-ink-subtle">
              {hero.focus.join('  /  ')}
            </p>
          </div>

          <NowLine locale={locale} />
        </div>

        <Portrait alt={hero.portrait} proof={hero.proof} />
      </Container>
    </section>
  )
}

export { HeroSection }
