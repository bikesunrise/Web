// Versiones reducidas de las imágenes (las crea scripts/variantes.py en data/variantes.json).
// Solo para componentes de servidor: el índice no debe acabar en el código del navegador.
import variantes from '@/data/variantes.json';

type Variante = [number, number, string]; // ancho, alto, ruta
const INDICE = variantes as unknown as Record<string, Variante[]>;

export function variantesDe(src?: string): Variante[] | undefined {
  if (!src) return undefined;
  return INDICE[src.replace(/^https:\/\/bikesunrise\.com(?=\/images\/)/, '').split('?')[0]];
}

/** La versión más pequeña que cubre `ancho` px (o la mayor que haya). */
export function aMedida(src: string, ancho = 800): string {
  const v = variantesDe(src);
  if (!v) return src;
  return (v.find(([w]) => w >= ancho) || v[v.length - 1])[2];
}

/** srcset con todas las versiones, o undefined si la imagen no tiene. */
export function srcsetDe(src: string): string | undefined {
  const v = variantesDe(src);
  return v && v.length ? v.map(([w, , r]) => `${r} ${w}w`).join(', ') : undefined;
}

/** Proporción original (ancho y alto) para reservar el hueco y evitar saltos. */
export function medidas(src: string): { width: number; height: number } | undefined {
  const v = variantesDe(src);
  if (!v || !v.length) return undefined;
  const [w, h] = v[v.length - 1];
  return { width: w, height: h };
}

/** Reescribe las <img> locales de un bloque HTML para servir WebP a medida, con carga diferida. */
export function optimizarHtml(html: string): string {
  if (!html.includes('<img')) return html;
  return html.replace(/<img\b([^>]*?)\ssrc="([^"]+)"([^>]*)>/g, (todo, antes: string, src: string, despues: string) => {
    const v = variantesDe(src);
    if (!v || /\ssrcset=/.test(antes + despues)) return todo;
    const resto = (antes + despues).replace(/\s(width|height)="[^"]*"/g, '');
    const [w, h] = v[v.length - 1];
    const lazy = /\sloading=/.test(resto) ? '' : ' loading="lazy"';
    const dec = /\sdecoding=/.test(resto) ? '' : ' decoding="async"';
    return `<img${resto.replace(/\s*\/$/, '')} src="${aMedida(src, 1400)}" srcset="${srcsetDe(src)}" sizes="(max-width: 900px) 100vw, 900px" width="${w}" height="${h}"${lazy}${dec}>`;
  });
}
