type Mockup = 'tree'

type LinkItem = {
  id: string
  label: string
  href: string
}

type Experience = {
  id: string
  period: string
  role: string
  company: string
  context: string
  summary: string[]
  stack: string[]
  note?: string[]
  links?: LinkItem[]
}

type Project = {
  id: string
  index: string
  title: string
  subtitle: string
  status?: string
  links: LinkItem[]
  details: { label: string; text: string }[]
  stack: string[]
  mockup: Mockup
}

type Contribution = {
  id: string
  project: string
  org: string
  summary: string
  status: 'merged' | 'closed'
  links: LinkItem[]
}

type Stat = {
  id: string
  value: string
  label: string
  href: string
}

type Chapter = {
  period: string
  text: string
}

type Tool = {
  id: string
  label: string
  items: string[]
}

type Interest = {
  id: string
  title: string
  description: string
  href?: string
}

type FooterLink = {
  id: string
  label: string
  href: string
  external?: boolean
}

type SectionIntro = {
  label: string
  title: string
  intro: string[]
}

type PageMeta = {
  title: string
  description: string
}

type Ui = {
  skipToContent: string
  brand: { label: string }
  listening: {
    button: string
    title: string
    player: string
    note: string
    policy: string
    close: string
  }
  primaryNav: string
  toc: string
  nav: LinkItem[]
  language: string
  theme: { label: string; system: string; light: string; dark: string }
  newTab: string
  stack: string
  merged: string
  prClosed: string
  columns: { contact: string; social: string; site: string }
  privacyChoices: string
  consent: {
    text: string
    policy: string
    accept: string
    decline: string
    note: string[]
  }
}

type Proof = {
  steps: string[]
  draft: string
  conclusion: string
}

type Hero = {
  label: string
  lines: [string, string]
  highlight: string
  summary: string
  focus: string[]
  proof: Proof
  name: string
  cta: string
  portrait: string
}

type HomePage = 'work' | 'about' | 'blog'

type HomeContent = {
  meta: Pick<PageMeta, 'description'>
  hero: Hero
  now: {
    label: string
    at: string
  }
  pages: {
    label: string
    title: string
    items: { id: HomePage; text: string }[]
  }
  latest: {
    title: string
  }
}

type OpenSource = SectionIntro & {
  contributions: Contribution[]
  answers: {
    label: string
    summary: string
    profile: string
    items: LinkItem[]
  }
}

type WorkContent = {
  meta: PageMeta
  experience: SectionIntro & { items: Experience[] }
  openSource: OpenSource
  projects: SectionIntro & {
    archive: { text: string; label: string; href: string }
    items: Project[]
  }
  toolbox: { label: string; title: string; groups: Tool[] }
}

type AboutContent = {
  meta: PageMeta
  engineering: {
    label: string
    title: string
    summary: string[]
    principle: string[]
  }
  journey: {
    label: string
    title: string
    story: string
    chapters: Chapter[]
    timeline: { label: string; href: string }
    facts: Stat[]
  }
  outside: { label: string; title: string; items: Interest[] }
  contact: { title: string; cta: string }
}

type BlogContent = {
  meta: PageMeta
  label: string
  labels: {
    readingTime: string
    published: string
    updated: string
    draft: string
    empty: string
    all: string
    contents: string
    feed: string
  }
  comments: CommentsCopy
}

type CommentsCopy = {
  title: string
  intro: string
  viewOnGitHub: string
  empty: string
  loading: string
  unavailable: string
  noPullRequest: string
  login: string
  logout: string
  signedInAs: string
  placeholder: string
  submit: string
  sending: string
  markdownHint: string
  edit: string
  delete: string
  save: string
  saving: string
  cancel: string
  deleting: string
  confirmDelete: string
  edited: string
  errors: Record<
    | 'generic'
    | 'login_required'
    | 'comment_too_long'
    | 'comments_locked'
    | 'not_your_comment'
    | 'comment_not_found'
    | 'rate_limited',
    string
  >
}

type Footer = {
  title: string
  tagline: string
  location: string
  owner: string
  company: string
  cnpj: string
  farewell: string[]
  contact: FooterLink[]
  social: FooterLink[]
  site: FooterLink[]
}

type SiteContent = {
  ui: Ui
  footer: Footer
  home: HomeContent
  work: WorkContent
  about: AboutContent
  blog: BlogContent
}

export type {
  AboutContent,
  BlogContent,
  CommentsCopy,
  Chapter,
  Contribution,
  Experience,
  Footer,
  FooterLink,
  Hero,
  HomeContent,
  Interest,
  LinkItem,
  Mockup,
  OpenSource,
  PageMeta,
  Project,
  Proof,
  SiteContent,
  Stat,
  Tool,
  Ui,
  WorkContent,
}
