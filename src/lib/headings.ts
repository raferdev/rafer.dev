type Heading = { id: string; title: string; depth: 2 | 3 }

const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'

const slugger = () => {
  const taken = new Map<string, number>()
  return (text: string) => {
    const base = slugify(text)
    const count = taken.get(base) ?? 0
    taken.set(base, count + 1)
    return count ? `${base}-${count + 1}` : base
  }
}

const withoutTags = (text: string) => {
  let result = ''
  let inTag = false
  for (const char of text) {
    if (char === '<') inTag = true
    else if (char === '>') inTag = false
    else if (!inTag) result += char
  }
  return result
}

const plainText = (markdown: string) =>
  withoutTags(markdown)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim()

const readHeadings = (markdown: string): Heading[] => {
  const slug = slugger()
  const headings: Heading[] = []
  let fence = ''

  for (const line of markdown.split('\n')) {
    const marker = line.match(/^\s*(```+|~~~+)/)?.[1]
    if (marker) {
      if (!fence) fence = marker
      else if (marker.startsWith(fence)) fence = ''
      continue
    }
    if (fence) continue

    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/)
    if (!match) continue
    const title = plainText(match[2])
    headings.push({
      id: slug(title),
      title,
      depth: match[1].length as 2 | 3,
    })
  }

  return headings
}

export { readHeadings, slugger }
export type { Heading }
