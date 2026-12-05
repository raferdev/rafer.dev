import Link from 'next/link'

import { getContent } from '@/config/content'
import { Locale, paths } from '@/config/i18n'
import { Annotation } from '@/components/Annotation'
import { Container } from '@/components/Container'
import { SectionLabel } from '@/components/SectionLabel'
import { Sketch } from '@/components/Sketch'

import { NowLine } from './nowLine'

const Portrait = ({ alt, aside }: { alt: string; aside: string[] }) => (
  <figure className="relative mx-auto w-full max-w-[19rem] sm:max-w-[23.3rem] lg:mx-0 lg:-mt-6 lg:justify-self-end">
    <img
      src="/brand/charcoal-profile.webp"
      alt={alt}
      width={373}
      height={382}
      fetchPriority="high"
      className="charcoal aspect-[373/382] h-auto w-full object-cover"
    />
    <figcaption className="relative -mt-2 flex justify-center pr-10 sm:pr-16">
      <Annotation lines={aside} className="ink-wander mt-10 -rotate-3" />
      <Sketch
        name="portrait-arrow"
        className="ink-sway absolute -top-9 right-0 h-[3.6rem] w-[4.8rem] sm:h-[4.875rem] sm:w-[6.5rem]"
      />
    </figcaption>
  </figure>
)

const HeroSection = ({ locale }: { locale: Locale }) => {
  const { hero } = getContent(locale).home

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-x-clip">
      <Container className="grid gap-y-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,23.3rem)] lg:gap-x-8">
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
              className="group relative -ml-5 inline-flex h-[4.875rem] w-[16.75rem] items-center justify-center rounded-full font-sans text-body font-bold text-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen sm:-ml-11"
            >
              <Sketch
                name="circled-note"
                className="ink-redraw absolute inset-0 h-full w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]"
              />
              <span className="ink-lift relative">{hero.cta}</span>
            </Link>
            <p className="font-sans text-meta text-ink-subtle">
              {hero.focus.join('  /  ')}
            </p>
          </div>

          <NowLine locale={locale} />
        </div>

        <Portrait alt={hero.portrait} aside={hero.aside} />
      </Container>
    </section>
  )
}

export { HeroSection }
