const serialize = (data: object) =>
  JSON.stringify(data).replace(/</g, '\\u003c')

const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: serialize(data) }}
  />
)

export { JsonLd }
