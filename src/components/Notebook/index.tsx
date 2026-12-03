import { OptClassName } from '@/@types/components'
import { cn } from '@/utils/cn'

const layers = [
  ['construction', '18.26% 13.91% 15.65% 11.83%', '0 0 -0.12% 0'],
  ['page-block', '22.61% 18.05% 23.04% 13.02%', '-0.36% -0.19%'],
  ['left-leaf', '20.87% 50.89% 26.96% 13.02%', '-0.35%'],
  ['right-leaf', '21.74% 18.93% 26.96% 45.27%', '-0.36% -0.35%'],
  ['spine', '30.43% 50.59% 28.7% 44.67%', '0 -1.24% -0.14% -1.12%'],
  ['connectors', '36.96% 63.31% 50% 28.99%', '-1.08% -1.25%'],
  ['box-one', '30.87% 69.82% 59.57% 21.6%', '-0.88% -0.81% -0.89% -1.29%'],
  ['box-two', '34.78% 58.88% 55.65% 32.84%', '-0.89% -0.15% -0.89% -1.34%'],
  ['box-three', '48.7% 64.79% 41.3% 26.63%', '-0.85% -1.29% -0.84% -0.82%'],
  ['ruled-lines', '32.61% 27.81% 47.39% 52.66%', '-0.65% -0.45%'],
  [
    'crease-hatching',
    '71.74% 44.38% 21.74% 28.7%',
    '-1.33% -0.25% -1.5% -0.22%',
  ],
  ['pencil-shadow', '58.7% 26.04% 24.78% 58.88%', '-2.76% -2.06%'],
  ['pencil', '45.22% 15.09% 17.39% 52.66%', '-0.38% -0.41% -0.52% -0.41%'],
] as const

const Notebook = ({ className }: OptClassName) => (
  <div
    aria-hidden="true"
    className={cn('relative aspect-[338/230] w-full max-w-[21rem]', className)}
  >
    {layers.map(([name, outer, inner]) => (
      <div key={name} className="absolute" style={{ inset: outer }}>
        <div className="absolute" style={{ inset: inner }}>
          <img
            src={`/brand/notebook/${name}.svg`}
            alt=""
            decoding="async"
            className="sketch block h-full w-full dark:mix-blend-screen"
          />
        </div>
      </div>
    ))}
  </div>
)

export { Notebook }
