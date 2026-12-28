// llms.txt (https://llmstxt.org): índice de la web para asistentes de IA, generado desde el contenido en cada build.
import { entries } from '@/lib/content';
import { SIN_INDICE, CANONICA, SITIO } from '@/lib/seo';
export const dynamic = 'force-static';

const SECCIONES: [string, string][] = [
  ['rutas', 'Guías de rutas en bicicleta por España (etapas, mapa, GPX, dónde dormir)'],
  ['eurovelo', 'Rutas EuroVelo'],
  ['viajes', 'Expediciones y viajes en bicicleta por países'],
  ['viajar', 'Cómo viajar en bicicleta: planificación, presupuesto y consejos'],
  ['resenas', 'Reseñas de material probado en viaje'],
  ['herramientas', 'Herramientas'],
  ['seguros', 'Seguros de viaje'],
];

const limpia = (t: string | undefined, titulo: string) => {
  let x = (t || '').replace(/\s+/g, ' ').trim();
  // sin el título repetido ni los dos puntos o la raya que lo separaban («Vía verde Ojos Negros: guía…» → «guía…»)
  if (x.toLowerCase().startsWith(titulo.toLowerCase())) x = x.slice(titulo.length).replace(/^[\s:–—-]+/, '').trim();
  return x.length > 180 ? x.slice(0, 177).replace(/\s+\S*$/, '') + '…' : x;
};
const linea = (e: { title: string; path: string; excerpt?: string }) => { const d = limpia(e.excerpt, e.title); return `- [${e.title}](${SITIO}${e.path}/)${d ? ': ' + d : ''}`; };
const APARTE = new Set(['/contacto', '/blog', '/videos-bikesunrise']);

export function GET() {
  const visibles = entries.filter(e => !SIN_INDICE.has(e.path) && !CANONICA[e.path] && e.blocks.length && !/aviso-legal|privacidad|cookies/.test(e.path));
  const usadas = new Set<string>();
  const partes = [
    '# Bikesunrise',
    '',
    '> Web de cicloturismo y bikepacking de Àlex Fernandez Gines, en español: guías de rutas con etapas y GPX, rutas EuroVelo, relatos de viajes en bicicleta (Europa, Asia y América) y reseñas de material usado en ruta. Canal de YouTube: https://www.youtube.com/@Bikesunrise',
    '',
  ];
  for (const [carpeta, nombre] of SECCIONES) {
    const lista = visibles.filter(e => e.path.split('/')[1] === carpeta && e.path.split('/').length > 2);
    if (!lista.length) continue;
    partes.push(`## ${nombre}`, '');
    for (const e of lista) { usadas.add(e.path); partes.push(linea(e)); }
    partes.push('');
  }
  const material = visibles.filter(e => !usadas.has(e.path) && e.kind !== 'archive' && !APARTE.has(e.path) && e.path.split('/').length === 2);
  if (material.length) {
    partes.push('## Guías de material y consejos para cicloturismo y bikepacking', '');
    for (const e of material) { usadas.add(e.path); partes.push(linea(e)); }
    partes.push('');
  }
  const resto = visibles.filter(e => !usadas.has(e.path) && e.kind !== 'archive');
  if (resto.length) {
    partes.push('## Optional', '');
    for (const e of resto) partes.push(linea(e));
    partes.push('');
  }
  return new Response(partes.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
