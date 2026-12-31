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

/** Última modificación real del contenido (fecha del commit que cambió la guía), no la del diseño. */
export const MODIFICADO: Record<string, string> = Object.fromEntries([
  '/rutas/camino-del-cid-en-bicicleta', '/rutas/etapas-pirinexus', '/rutas/ruta-del-carrilet', '/rutas/ruta-montanas-vacias',
  '/rutas/senda-del-oso-en-bicicleta', '/rutas/transpirenaica-en-bicicleta', '/rutas/via-de-la-plata-en-bicicleta',
  '/rutas/via-verde-de-la-sierra', '/rutas/via-verde-ojos-negros', '/rutas/via-verde-santander-mediterraneo',
].map(p => [p, '2026-11-24']));

const sinEtiquetas = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

/** Preguntas frecuentes de los bloques <details><summary> → FAQPage (solo si hay al menos 2). Los <details data-bs-dir>
 *  (directorio tramo a tramo de la «Guía práctica») no son preguntas y se saltan. */
export function faqDe(htmls: string[]): object | undefined {
  const qa: object[] = [];
  for (const h of htmls) {
    if (!h.includes('<details')) continue;
    for (const m of h.matchAll(/<details(?![^>]*data-bs-dir)[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
      const q = sinEtiquetas(m[1]), a = sinEtiquetas(m[2].replace(/<p>\s*(?:<(?:strong|b)>\s*)?<a\b[\s\S]*?<\/a>\s*(?:<\/(?:strong|b)>\s*)?<\/p>/g, ''));  // fuera los párrafos que solo son un enlace (p. ej. descuentos)
      if (q && a) qa.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
    }
  }
  return qa.length >= 2 ? { '@type': 'FAQPage', mainEntity: qa } : undefined;
}
