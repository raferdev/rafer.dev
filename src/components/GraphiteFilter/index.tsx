// The pencil-edge filter used by `.graphite` (see global.css). Render it once per page.
const GraphiteFilter = () => (
  <svg
    aria-hidden="true"
    width="0"
    height="0"
    className="absolute"
    focusable="false"
  >
    <filter id="graphite" x="-3%" y="-3%" width="106%" height="110%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.9"
        numOctaves={2}
        seed={4}
        result="noise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale={1.6}
        xChannelSelector="R"
        yChannelSelector="G"
        result="rough"
      />
      <feColorMatrix
        in="noise"
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.5"
        result="holes"
      />
      <feComposite in="rough" in2="holes" operator="in" />
    </filter>
  </svg>
)

export { GraphiteFilter }
