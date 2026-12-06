import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

const strokes = [
  [
    'M2 7C70 5 150 4.5 220 4C255 3.8 280 4 298 4.5',
    'M14 9.5C90 7.5 170 6.5 240 6.5C265 6.5 280 7 290 7',
  ],
  [
    'M1 4.5C60 5.5 130 6 200 6.5C240 6.8 275 6 299 5.5',
    'M10 7C80 8.5 150 8.5 215 8.8C250 9 275 8.5 292 8',
  ],
  [
    'M3 6.5C80 5.5 150 4 215 4.5C250 4.8 280 5.5 297 5',
    'M18 9C95 8 165 6.5 230 7C260 7.2 280 7.8 288 7.5',
  ],
]

type PencilLineProps = OptClassName & {
  variant?: number
}

const PencilLine = ({ variant = 0, className }: PencilLineProps) => {
  const [main, faint] = strokes[variant % strokes.length]

  return (
    <svg
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-drawn
      className={cn(
        'sketch pencil-mark block h-3 w-full overflow-visible',
        className
      )}
    >
      <g strokeLinecap="round">
        <path
          className="pencil-stroke"
          pathLength={1}
          d={main}
          stroke="#3D3B37"
          strokeOpacity="0.8"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="pencil-stroke"
          pathLength={1}
          d={faint}
          stroke="#625D55"
          strokeOpacity="0.5"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

export { PencilLine }
