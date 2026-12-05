import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge the site's five font sizes, otherwise it reads
// `text-lead` as a colour and drops it next to `text-ink-subtle`.
const twMerge = extendTailwindMerge({
  classGroups: {
    'font-size': [{ text: ['meta', 'body', 'lead', 'title', 'display'] }],
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
