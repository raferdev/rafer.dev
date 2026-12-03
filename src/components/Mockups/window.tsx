import { OptChildClassNameProps } from '@/@types/components'
import { cn } from '@/utils/cn'

type WindowProps = OptChildClassNameProps & {
  chrome?: boolean
}

const Window = ({ children, className, chrome = true }: WindowProps) => (
  <div
    className={cn(
      'rounded-[3px_6px_4px_5px] border-[1.5px] border-ink-subtle/50 bg-paper-card p-4 font-mono text-[11px] text-ink-soft',
      className
    )}
  >
    {chrome && (
      <div className="mb-3 flex gap-1.5">
        <span className="h-2 w-2 rounded-full border border-ink-subtle/70" />
        <span className="h-2 w-2 rounded-full border border-ink-subtle/70" />
        <span className="h-2 w-2 rounded-full border border-ink-subtle/70" />
      </div>
    )}
    {children}
  </div>
)

export { Window }
