import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

const sketches = {
  asterisk: [41, 39],
  'circled-note': [268, 78],
  crumbs: [87, 43],
  'double-underline': [221, 21],
  'graphite-swash': [150, 16],
  'heavy-underline': [635, 24],
  'hours-circle': [152, 87],
  'list-marks': [22, 153],
  'loop-arrow': [177, 127],
  'note-arrow': [75, 65],
  'notebook-scratch': [198, 20],
  'pencil-dash': [161, 13],
  'portrait-arrow': [105, 78],
  'rubbing-edge': [101, 25],
  'rubbing-margin': [30, 57],
  'rubbing-signoff': [123, 18],
  'signoff-flourish': [261, 26],
  timeline: [35, 211],
} as const

type SketchName = keyof typeof sketches

type SketchProps = OptClassName & {
  name: SketchName
}

const Sketch = ({ name, className }: SketchProps) => {
  const [width, height] = sketches[name]

  return (
    <img
      src={`/brand/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      decoding="async"
      className={cn('sketch', className)}
    />
  )
}

export { Sketch }
export type { SketchName }
