import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

type PencilCircleProps = OptClassName & {
  drawn?: boolean
}

const PencilCircle = ({ drawn = false, className }: PencilCircleProps) => (
  <svg
    viewBox="0 0 268 78"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    focusable="false"
    data-drawn={drawn || undefined}
    className={cn('sketch pencil-circle overflow-visible', className)}
  >
    <g opacity="0.68" strokeLinecap="round" strokeLinejoin="round">
      <path
        className="pencil-stroke"
        pathLength={1}
        d="M250 24C235 7 87 3 35 16C2 22 -1 40 17 53C53 78 232 66 254 47C267 35 258 21 240 16"
        strokeWidth="1.75"
        stroke="#3D3B37"
        strokeOpacity="0.77"
      />
      <path
        className="pencil-stroke"
        pathLength={1}
        d="M245 21C174 4 49 10 20 25C-1 41 31 61 84 65M81 68C143 72 226 63 249 50"
        strokeWidth="0.9"
        stroke="#625D55"
        strokeOpacity="0.43"
      />
    </g>
  </svg>
)

export { PencilCircle }
