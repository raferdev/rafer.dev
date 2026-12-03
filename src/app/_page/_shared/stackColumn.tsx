import { Annotation } from '@/components/Annotation'

type StackColumnProps = {
  label: string
  stack: string[]
  note?: string[]
}

const StackColumn = ({ label, stack, note }: StackColumnProps) => (
  <div>
    <h4 className="sr-only">{label}</h4>
    <ul className="flex flex-wrap gap-x-2 gap-y-1 font-sans text-base leading-6 text-ink-subtle">
      {stack.map((item) => (
        <li
          key={item}
          className="after:ml-2 after:content-['/'] last:after:content-none"
        >
          {item}
        </li>
      ))}
    </ul>
    {note && (
      <Annotation
        lines={note}
        underline
        className="ml-4 mt-8 -rotate-[6deg] xl:ml-8"
      />
    )}
  </div>
)

export { StackColumn }
