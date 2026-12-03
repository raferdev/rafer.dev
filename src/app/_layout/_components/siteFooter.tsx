import Link from 'next/link'
import {
  ArrowUpRight,
  Clock,
  FileText,
  Github,
  Instagram,
  Linkedin,
  LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Twitter,
  Youtube,
} from 'lucide-react'

import { FooterLink, getContent } from '@/config/content'
import { Locale } from '@/config/i18n'
import { trackable } from '@/lib/analytics'
import { withBlog } from '@/lib/blog'
import { Annotation } from '@/components/Annotation'
import { Container } from '@/components/Container'
import { PrivacyChoices } from '@/components/PrivacyChoices'
import { SectionLabel } from '@/components/SectionLabel'
import { Sketch } from '@/components/Sketch'

const icons: Record<string, LucideIcon> = {
  email: Mail,
  whatsapp: MessageCircle,
  cv: FileText,
  github: Github,
  linkedin: Linkedin,
  stackoverflow: MessagesSquare,
  wakatime: Clock,
  x: Twitter,
  youtube: Youtube,
  instagram: Instagram,
}

type Column = 'contact' | 'social' | 'site'

const tracking = (column: Column, id: string) => {
  if (column === 'contact' || id === 'linkedin') {
    return trackable('contact_click', { method: id })
  }
  if (column === 'social') return trackable('social_click', { network: id })
  return trackable('nav_click', { section: id })
}

const FooterLinks = ({
  column,
  links,
  newTab,
  children,
}: {
  column: Column
  links: FooterLink[]
  newTab: string
  children?: React.ReactNode
}) => (
  <ul className="mt-3 space-y-2 font-sans text-lg leading-[1.625rem] text-ink-soft">
    {links.map(({ id, label, href, external }) => {
      const Icon = icons[id]
      const Anchor = href.startsWith('/') ? Link : 'a'

      return (
        <li key={id}>
          <Anchor
            href={href}
            {...(external && { target: '_blank', rel: 'noreferrer' })}
            {...tracking(column, id)}
            className="inline-flex items-center gap-2 transition-colors hover:text-ink hover:underline hover:decoration-ink-subtle hover:decoration-1 hover:underline-offset-[6px]"
          >
            {Icon && (
              <Icon
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-ink-subtle"
              />
            )}
            {label}
            {external && !Icon && (
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                strokeWidth={1.75}
                className="text-ink-subtle"
              />
            )}
            {external && <span className="sr-only"> {newTab}</span>}
          </Anchor>
        </li>
      )
    })}
    {children && <li>{children}</li>}
  </ul>
)

const ColumnTitle = ({ id, children }: { id: string; children: string }) => (
  <h2
    id={id}
    className="font-sans text-[1.0625rem] font-bold lowercase text-ink-subtle"
  >
    {children}
  </h2>
)

const SiteFooter = ({ locale }: { locale: Locale }) => {
  const { footer, ui } = getContent(locale)
  const [email, ...channels] = footer.contact

  return (
    <footer id="contact" data-ga-section="contact">
      <Container>
        <div className="grid gap-12 pb-10 pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <SectionLabel className="lowercase">
              {ui.columns.contact}
            </SectionLabel>
            <h2
              id="footer-contact"
              className="mt-2 w-fit -rotate-1 font-hand text-[2.75rem] font-bold leading-[1.12] text-ink sm:text-[3.5rem]"
            >
              {footer.title}
            </h2>
            <p className="mt-3 max-w-md font-sans text-lg leading-[1.6] text-ink-soft sm:text-[1.3125rem]">
              {footer.tagline}
            </p>

            <p className="relative mt-6 w-fit pb-4">
              <a
                href={email.href}
                {...tracking('contact', email.id)}
                className="inline-flex items-center gap-2 font-sans text-xl font-bold text-pen hover:text-ink sm:text-[1.4375rem]"
              >
                {email.label}
                <span aria-hidden="true">→</span>
              </a>
              <Sketch
                name="double-underline"
                className="absolute bottom-0 left-0 h-[1.3rem] w-[95%] -rotate-2"
              />
            </p>

            <FooterLinks column="contact" links={channels} newTab={ui.newTab} />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:pt-12">
            <nav aria-labelledby="footer-social">
              <ColumnTitle id="footer-social">{ui.columns.social}</ColumnTitle>
              <FooterLinks
                column="social"
                links={footer.social}
                newTab={ui.newTab}
              />
            </nav>

            <nav aria-labelledby="footer-site">
              <ColumnTitle id="footer-site">{ui.columns.site}</ColumnTitle>
              <FooterLinks
                column="site"
                links={withBlog(footer.site)}
                newTab={ui.newTab}
              >
                <PrivacyChoices label={ui.privacyChoices} />
              </FooterLinks>
            </nav>

            <p className="flex items-center gap-2 font-sans text-base text-ink-subtle sm:col-span-2">
              <MapPin aria-hidden="true" size={16} strokeWidth={1.5} />
              {footer.location}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 pb-10 pt-4 md:flex-row md:items-end md:justify-between">
          <p className="font-sans text-base leading-6 text-ink-subtle">
            © {new Date().getFullYear()} {footer.owner}
            <span> · </span>
            <br className="sm:hidden" />
            {footer.company}
            <span> · </span>
            CNPJ {footer.cnpj}
          </p>
          <div className="relative self-end pb-6 pr-2 md:mr-8">
            <Annotation
              lines={footer.farewell}
              className="-rotate-3 text-[1.8rem] text-ink-soft"
            />
            <Sketch
              name="signoff-flourish"
              className="absolute -right-4 bottom-0 h-[1.625rem] w-[16.3rem] max-w-[110%]"
            />
            <Sketch
              name="rubbing-signoff"
              className="absolute -bottom-4 -right-6 hidden sm:block"
            />
          </div>
        </div>
      </Container>
    </footer>
  )
}

export { SiteFooter }
