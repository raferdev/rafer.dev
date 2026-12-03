import { getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { Container } from '@/components/Container'
import { Sketch } from '@/components/Sketch'

const ContactCta = ({ locale }: { locale: Locale }) => {
  const { contact } = getContent(locale).about

  return (
    <section aria-labelledby="contact-cta-title">
      <Container className="flex flex-wrap items-center gap-x-16 gap-y-6 pb-4 pt-16">
        <h2
          id="contact-cta-title"
          className="w-fit -rotate-1 font-hand text-[2.25rem] font-bold leading-[1.12] text-ink sm:text-[2.75rem]"
        >
          {contact.title}
        </h2>
        <a
          href="#contact"
          {...trackable('nav_click', { section: 'contact' })}
          className="group relative -ml-5 inline-flex h-[4.875rem] w-[16.75rem] items-center justify-center rounded-full font-sans text-lg font-bold text-pen focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
        >
          <Sketch
            name="circled-note"
            className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]"
          />
          <span className="relative">
            {contact.cta} <span aria-hidden="true">→</span>
          </span>
        </a>
      </Container>
    </section>
  )
}

export { ContactCta }
