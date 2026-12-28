// Bloque «Material para esta ruta» (28/12/2026): enlaza desde guías y páginas de material a las reseñas que
// sirven allí, con el motivo sacado de un dato de la propia guía (data/material-rutas.json).
import Link from 'next/link';
import mapa from '@/data/material-rutas.json';
import { byPath } from '@/lib/content';
import { fotoProducto } from '@/lib/tarjetas';

const MAPA = mapa as unknown as Record<string, [string, string][]>;

export default function MaterialRuta({ path, titulo = 'Material para esta ruta' }: { path: string; titulo?: string }) {
  const filas = (MAPA[path] || []).map(([p, motivo]) => ({ e: byPath.get(p), motivo })).filter(f => f.e);
  if (!filas.length) return null;
  return <section className="indice-rel material-ruta" aria-labelledby="material-ruta-t">
    <h2 id="material-ruta-t">{titulo}</h2>
    <div className="indice-rel-lista">{filas.map(({ e, motivo }) => {
      const foto = fotoProducto(e!);
      return <Link className="indice-fila" href={e!.path + '/'} key={e!.path}>
        {foto ? <img className="material-ruta-foto" src={foto.replace('._AC_SL800_.', '._AC_SL300_.')} alt="" loading="lazy" decoding="async" /> : <span />}
        <span className="indice-txt"><strong>{e!.title.split(':')[0]}</strong><span className="indice-lugar">{motivo}</span></span>
        <span className="indice-flecha" aria-hidden="true">→</span></Link>;
    })}</div>
  </section>;
}
