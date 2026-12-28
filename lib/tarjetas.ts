// Datos de cada tarjeta del listado «cuaderno» (propuesta E del boceto bocetos/blog-listado, 25/12/2026).
// En los viajes de América la foto es el fotograma del vídeo (sin el texto de la miniatura) y,
// si el viaje tiene cartel, su mapa va como sello y se muestra de dónde a dónde.
import fotos from '@/components/historia-v2/fotos.json';
import carteles from '@/components/historia-v2/carteles.json';
import trazos from '@/components/historia-v2/trazos.json';
import { imageFor, type Entry } from './content';
import { aMedida } from './imagenes';
import type { Tarjeta } from '@/components/ArchiveBrowser';

type Foto = { hero: { src: string; alt: string } };
type Cartel = { sub?: string };
type Trazo = { inicio: { lugar: string }; fin: { lugar: string } };

// En las reseñas, la portada de la tarjeta es la foto del producto (la de su ficha en la reseña, 28/12/2026).
export function fotoProducto(e: Entry): string | undefined {
  if (!e.path.startsWith('/resenas/')) return undefined;
  for (const b of e.blocks) {
    const m = b.type === 'html' && typeof b.value === 'string' && b.value.match(/class="bs-producto-foto"[^>]*>\s*(?:<a[^>]*>\s*)?<img[^>]+src="([^"]+)"/);
    if (m) return m[1].replace('._AC_SL500_.', '._AC_SL800_.');
  }
  return undefined;
}

export function tarjetaDe(e: Entry): Tarjeta {
  const slug = e.path.startsWith('/viajes/') ? e.path.split('-por-')[1] || '' : '';
  const foto = (fotos as unknown as Record<string, Foto>)[slug];
  const cartel = (carteles as unknown as Record<string, Cartel>)[slug];
  const trazo = (trazos as unknown as Record<string, Trazo>)[slug];
  const producto = fotoProducto(e);
  return {
    path: e.path,
    title: e.title,
    excerpt: e.excerpt,
    coverage: !!e.coverage,
    img: foto ? foto.hero.src : producto || aMedida(imageFor(e), 800),
    producto: !!producto,
    alt: foto ? foto.hero.alt : e.title,
    mapa: cartel ? `/historias/${slug}/cartel-mapa.svg` : undefined,
    episodios: cartel?.sub ? cartel.sub.split(' · ')[0] : undefined,
    de: trazo?.inicio.lugar,
    a: trazo?.fin.lugar,
  };
}
