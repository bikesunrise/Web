// Ayudas de SEO: títulos que caben en Google y datos estructurados (schema.org).
import type { Metadata } from 'next';

export const SITIO = 'https://bikesunrise.com';
export const AUTOR = { '@type': 'Person', name: 'Àlex Fernandez Gines', url: `${SITIO}/contacto/` };
export const EDITOR = {
  '@type': 'Organization',
  name: 'Bikesunrise',
  url: `${SITIO}/`,
  logo: { '@type': 'ImageObject', url: `${SITIO}/images/logo.png`, width: 512, height: 512 },
  sameAs: ['https://www.youtube.com/@Bikesunrise', 'https://www.instagram.com/bikesunrise/'],
};

/** Con « | Bikesunrise» el título pasa de 60 caracteres: se publica sin la marca. */
export function titulo(t: string): Metadata['title'] {
  return t.length + ' | Bikesunrise'.length > 60 ? { absolute: t } : t;
}

export function absoluta(url: string) {
  return url.startsWith('http') ? url : SITIO + url;
}

/** Páginas sin entrada en Google: autor de WordPress, duplicados. */
export const SIN_INDICE = new Set(['/author/bikeadmin']);
/** Duplicados que apuntan a su página principal. */
export const CANONICA: Record<string, string> = { '/portfolios': '/portfolio/viajes' };
