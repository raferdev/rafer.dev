import { CSSProperties } from 'react'

const strokes = [
  'M1 6C22 4 48 7 70 5C82 4 92 6 99 5',
  'M1 5C18 7 40 4 62 6C78 7 90 4 99 6',
  'M1 6C30 5 52 4 74 6C86 7 94 5 99 4',
]

const SPEED = 22

type PencilUnderlineProps = {
  text: string
  weight?: number
  drawn?: boolean
}

const PencilUnderline = ({
  text,
  weight = 1.5,
  drawn = false,
}: PencilUnderlineProps) => {
  const words = text.split(/\s+/).filter(Boolean)
  let start = 0

  return (
    <span>
      {words.map((word, index) => {
        const last = index === words.length - 1
        const length = word.length + (last ? 0 : 1)
        const style = {
          '--pencil-delay': `${start * SPEED}ms`,
          '--pencil-time': `${length * SPEED}ms`,
        } as CSSProperties
        start += length

        return (
          <span key={index}>
            <span className="relative inline-block">
              {word}
              <svg
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                focusable="false"
                style={style}
                data-drawn={drawn || undefined}
                className={
                  last
                    ? 'sketch pencil-mark pencil-underline absolute -bottom-[0.12em] left-0 h-[0.3em] w-full overflow-visible'
                    : 'sketch pencil-mark pencil-underline absolute -bottom-[0.12em] left-0 h-[0.3em] w-[calc(100%+0.4em)] overflow-visible'
                }
              >
                <path
                  className="pencil-stroke"
                  pathLength={1}
                  d={strokes[index % strokes.length]}
                  stroke="#3D3B37"
                  strokeOpacity="0.8"
                  strokeWidth={weight}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            {last ? null : ' '}
          </span>
        )
      })}
    </span>
  )
}

export { PencilUnderline }
