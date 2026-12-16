// JSON-LD de schema.org para buscadores. Se pinta en el HTML estático.
export default function DatosEstructurados({ datos }: { datos: object | object[] }) {
  const lista = Array.isArray(datos) ? datos : [datos];
  return <>{lista.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...d }).replace(/</g, '\\u003c') }} />)}</>;
}
