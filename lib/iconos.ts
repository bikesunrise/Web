// Iconos propios de Bikesunrise (25/12/2026): estilo plano, con el objeto sobre un disco de color y una
// sombra larga a 45°, con la paleta de la web. Los eligió el Àlex a partir de una referencia de Pinterest.
// Boceto y versiones anteriores en bocetos/fichas-relacionados (iconos5.py).
// Cada icono es un <symbol> del sprite (SPRITE_ICONOS, que pinta <IconosSprite/>). El SVG de cada uso solo
// lleva <use>, así un icono repetido en una página no repite el dibujo.
// En el HTML del contenido se escriben como <i class="bs-i" data-i="nombre"></i>; ArticleBody los
// sustituye por el SVG.

const v = (n: string, d: string) => `fill="var(--i${n},${d})"`;
const W = v('w', '#fbf6ec'), S = v('s', '#e6dac5'), D = v('d', '#24473c'), R = v('r', '#d96a45');
const X = (d: string) => v('x', d), Y = (d: string) => v('y', d);
const trazo = (n: string, d: string, w: number) => `fill="none" stroke="var(--i${n},${d})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

function rayos(): string {
  return [12, 46, 90, 134, 168].map((g) => {
    const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = -s, py = -c;
    const bx = 24 + c * 12.2, by = 32 - s * 12.2, tx = 24 + c * 18, ty = 32 - s * 18, w = 1.5;
    const f = (x: number) => x.toFixed(1);
    return `M${f(bx + px * w)} ${f(by + py * w)}L${f(tx + px * 0.6)} ${f(ty + py * 0.6)}L${f(tx - px * 0.6)} ${f(ty - py * 0.6)}L${f(bx - px * w)} ${f(by - py * w)}z`;
  }).join('');
}
const MONT = `<path ${S} d="M22 36l8.5-13.5L39 36z"/><path ${W} d="M9 36l10.5-16.5L30 36z"/><path ${S} d="M19.5 19.5L30 36h-5.4z" opacity=".55"/>`;
const BASE = `<rect ${W} x="8" y="35.4" width="32" height="2.6" rx="1.3"/>`;
const PULGAR = `<path ${W} d="M17.6 22h4l4-7.4c.6-1.2 2-1.6 3-.8.8.6 1 1.6.7 2.6l-1.3 4.2h5.8c1.6 0 2.8 1.5 2.4 3.1l-1.9 7.6c-.3 1.2-1.4 2-2.6 2H17.6z"/><path ${S} d="M17.6 28.6h17l-.9 3.7c-.3 1.2-1.4 2-2.6 2H17.6z"/><rect ${R} x="11.6" y="21.4" width="6.4" height="13.4" rx="1.2"/>`;

// nombre: [color del disco, dibujo]
const DIBUJOS: Record<string, [string, string]> = {
  consejo: ['#7d7a3a', `<circle ${W} cx="24" cy="20" r="8.6"/><path ${S} d="M24 11.4a8.6 8.6 0 0 1 0 17.2z"/><path ${W} d="M20 27h8l-1 4h-6z"/><rect ${D} x="20.4" y="31.6" width="7.2" height="2.2" rx="1.1"/><rect ${D} x="21.4" y="34.8" width="5.2" height="2.2" rx="1.1"/><path ${trazo('w', '#fbf6ec', 2)} d="M24 5.6v2.6M13.4 9.6l1.8 1.8M34.6 9.6l-1.8 1.8M9.6 20h2.6M35.8 20h2.6"/><path ${trazo('r', '#d96a45', 1.5)} d="M21.4 21.6l1.3-2.2 1.3 2.2 1.3-2.2 1.3 2.2"/>`],
  aviso: ['#b55332', `<path ${W} d="M24 11.2c.8 0 1.5.4 1.9 1.1l11.6 20.4c.8 1.4-.2 3.1-1.9 3.1H12.4c-1.6 0-2.7-1.7-1.9-3.1l11.6-20.4c.4-.7 1.1-1.1 1.9-1.1z"/><path ${S} d="M24 11.2c.8 0 1.5.4 1.9 1.1l11.6 20.4c.8 1.4-.2 3.1-1.9 3.1H24z"/><rect ${D} x="22.6" y="18.6" width="2.8" height="9.2" rx="1.4"/><circle ${D} cx="24" cy="31.4" r="1.7"/>`],
  experiencia: ['#3f6476', `<path ${W} d="M8 16.6c5-1.6 10.4-1 16 2v17c-5.6-3-11-3.6-16-2z"/><path ${S} d="M24 18.6c5.6-3 11-3.6 16-2v17c-5-1.6-10.4-1-16 2z"/><path ${trazo('d', '#24473c', 1.3)} d="M11.4 21.6c3-.6 6-.3 9 .8M11.4 25.4c3-.6 6-.3 9 .8M11.4 29.2c3-.6 6-.3 9 .8"/><path ${R} d="M30.4 17.2v9.2l2.1-1.7 2.1 1.7v-9.9z"/>`],
  resumen: ['#294334', `<circle ${W} cx="24" cy="24" r="12.4"/><circle ${S} cx="24" cy="24" r="9.4"/><path ${R} d="M24 14.2l3.3 9.8h-6.6z"/><path ${D} d="M24 33.8l-3.3-9.8h6.6z"/><circle ${W} cx="24" cy="24" r="1.7"/>`],
  ficha: ['#8c5b38', `<path ${X('#5e3b22')} d="M14 12.6h20a2 2 0 0 1 2 2v21.4a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14.6a2 2 0 0 1 2-2z"/><rect ${W} x="15" y="15.8" width="18" height="19.4" rx=".8"/><rect ${S} x="19" y="10.4" width="10" height="5.2" rx="1.4"/><rect ${D} x="18" y="20.6" width="12" height="1.7" rx=".85"/><rect ${D} x="18" y="24.8" width="12" height="1.7" rx=".85"/><rect ${D} x="18" y="29" width="7.6" height="1.7" rx=".85"/><circle ${R} cx="29.2" cy="29.8" r="1.7"/>`],
  pros: ['#5d7a55', PULGAR],
  contras: ['#8e3b46', `<g transform="translate(0 48) scale(1 -1)">${PULGAR}</g>`],
  distancia: ['#b55332', `<path ${W} d="M18 37V21c0-4 2.7-7 6-7s6 3 6 7v16z"/><path ${S} d="M24 14c3.3 0 6 3 6 7v16h-6z"/><path ${D} d="M18 22.2V21c0-4 2.7-7 6-7s6 3 6 7v1.2z"/><rect ${D} x="20.3" y="25.4" width="7.4" height="5.2" rx=".9"/><rect ${W} x="22.1" y="27.4" width="3.8" height="1.2" rx=".6"/><rect ${W} x="14.5" y="36" width="19" height="2.6" rx="1.3"/>`],
  desnivel: ['#7d7a3a', MONT + BASE],
  subida: ['#5d7a55', MONT + `<path ${W} d="M35.4 9.5l5 5.4h-3.2v6.4h-3.6v-6.4h-3.2z"/>` + BASE],
  bajada: ['#3f6476', MONT + `<path ${W} d="M35.4 21.8l5-5.4h-3.2V10h-3.6v6.4h-3.2z"/>` + BASE],
  alto: ['#294334', `<path ${W} d="M9.5 37L24 16l14.5 21z"/><path ${S} d="M24 16l14.5 21H24z"/><rect ${W} x="23.2" y="7.6" width="1.6" height="9.4"/><path ${R} d="M24.8 7.8l7.4 2.7-7.4 2.7z"/><rect ${W} x="8" y="36" width="32" height="2.6" rx="1.3"/>`],
  dias: ['#c4903a', `<path ${W} d="M14 32a10 10 0 0 1 20 0z"/><path ${S} d="M24 22a10 10 0 0 1 10 10H24z"/><path ${W} d="${rayos()}"/><rect ${W} x="7" y="31.6" width="34" height="2.6" rx="1.3"/><rect ${W} x="13" y="36.4" width="22" height="2" rx="1"/><rect ${W} x="18.5" y="40.4" width="11" height="2" rx="1"/>`],
  temporada: ['#8c5b38', `<path ${W} d="M22 38.4C12 34.4 11 22 17 10.8c7.2 8 10.2 19.2 5 27.6z"/><path ${S} d="M17 10.8c7.2 8 10.2 19.2 5 27.6-1-9.6-2.4-18.6-5-27.6z"/><path ${X('#f2b58f')} d="M25.4 39.4c1.4-10.4 8.6-17.8 16.8-18-.7 10.3-7.4 17.4-16.8 18z"/><path ${Y('#e39467')} d="M25.4 39.4c3.6-6.2 9.4-12.8 16.8-18-.7 10.3-7.4 17.4-16.8 18z"/>`],
  firme: ['#7a7468', `<path ${S} d="M8 23.4l5.8-5.6 4 3.2 6.2-6.6 6.4 5.8 3.6-3 6 6.2z"/><path ${X('#34312b')} d="M22.4 23h3.2l11.4 14.4H11z"/><rect ${W} x="23.45" y="25.2" width="1.1" height="2.4"/><rect ${W} x="23.2" y="29.4" width="1.6" height="3"/><rect ${W} x="23" y="33.8" width="2" height="3.6"/><ellipse ${W} cx="10" cy="32.6" rx="1.8" ry="1.2"/><ellipse ${W} cx="37.6" cy="31" rx="1.4" ry="1"/><ellipse ${S} cx="39.4" cy="35" rx="1.6" ry="1.1"/><rect ${W} x="7.5" y="37" width="33" height="2.6" rx="1.3"/>`],
  tipo: ['#8e3b46', `<rect ${W} x="22.6" y="11" width="2.8" height="26"/><rect ${S} x="24" y="11" width="1.4" height="26"/><path ${W} d="M25.4 13h11.8l4 4.2-4 4.2H25.4z"/><path ${S} d="M25.4 17.2h15.8l-4 4.2H25.4z"/><path ${X('#e7b45e')} d="M22.6 23.4H10.8l-4 4.2 4 4.2h11.8z"/><path ${Y('#cf9a3f')} d="M22.6 27.6H6.8l4 4.2h11.8z"/><rect ${W} x="15" y="36" width="18" height="2.6" rx="1.3"/>`],
  agua: ['#2f6f8f', `<rect ${D} x="20.6" y="8.6" width="6.8" height="4" rx="1"/><path ${W} d="M21 12.6h6v2.4l2.6 3.2c.5.6.8 1.4.8 2.2V36a2.4 2.4 0 0 1-2.4 2.4H20a2.4 2.4 0 0 1-2.4-2.4V20.4c0-.8.3-1.6.8-2.2L21 15z"/><path ${X('#9fcfe2')} d="M17.6 25.6h12.8V36a2.4 2.4 0 0 1-2.4 2.4H20a2.4 2.4 0 0 1-2.4-2.4z"/><path ${S} d="M24 12.6h3v2.4l2.6 3.2c.5.6.8 1.4.8 2.2v5.2H24z"/><path ${W} d="M24 28.4c1.4 1.8 2.2 3 2.2 4 0 1.2-1 2.1-2.2 2.1s-2.2-.9-2.2-2.1c0-1 .8-2.2 2.2-4z"/>`],
  dormir: ['#4f7a52', `<path ${W} d="M8 36L24 13l16 23z"/><path ${S} d="M24 13l16 23H24z"/><path ${D} d="M19.4 36L24 27.2 28.6 36z"/><path ${trazo('r', '#d96a45', 1.7)} d="M24 13l-2-3.6M24 13l2-3.6"/><rect ${W} x="6" y="35.6" width="36" height="2.6" rx="1.3"/>`],
  cocina: ['#7a5b2f', `<path ${trazo('w', '#fbf6ec', 1.8)} d="M18 12.4c-1-1.6 1-2.4 0-4.2M24 11.4c-1-1.6 1-2.4 0-4.2M30 12.4c-1-1.6 1-2.4 0-4.2"/><rect ${D} x="21.6" y="14.2" width="4.8" height="3" rx="1.2"/><path ${W} d="M13 19h22v8a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6z"/><path ${S} d="M13 26h22v1a6 6 0 0 1-6 6H19a6 6 0 0 1-6-6z"/><rect ${D} x="11" y="17" width="26" height="3" rx="1.5"/><path ${R} d="M24 41.6c-2.4 0-3.8-1.4-3.8-3.2 0-1.8 1.8-2.6 2.2-4.4 1.2.8 1.6 1.8 1.6 2.6.5-.9 1.2-1.4 1-2.6 1.7 1.2 2.8 2.7 2.8 4.4 0 1.8-1.4 3.2-3.8 3.2z"/>`],
  peso: ['#6b4f8a', `<path ${trazo('d', '#24473c', 2.2)} d="M21 12.4V9.8a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 27 9.8v2.6"/><path ${W} d="M15 18.4a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6V35a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z"/><path ${S} d="M24 12.4h3a6 6 0 0 1 6 6V35a3 3 0 0 1-3 3h-6z"/><rect ${D} x="15" y="20.4" width="18" height="1.8"/><rect ${R} x="18.6" y="27" width="10.8" height="7.4" rx="1.6"/>`],
  precio: ['#c4903a', `<path ${W} d="M25.6 10.4h10a2 2 0 0 1 2 2v10l-14 14a2 2 0 0 1-2.8 0l-9.2-9.2a2 2 0 0 1 0-2.8z"/><path ${S} d="M37.6 13.4v9l-14 14a2 2 0 0 1-2.8 0l-4.6-4.6z"/><circle ${R} cx="31.6" cy="16.4" r="3.2"/><circle ${D} cx="31.6" cy="16.4" r="1.5"/><path ${trazo('d', '#24473c', 1.4)} d="M32.6 15.4c2.2-3 4.8-4.6 7.8-4.6"/>`],
  bici: ['#b55332', `<circle ${trazo('w', '#fbf6ec', 2.6)} cx="14.6" cy="29.4" r="6.4"/><circle ${trazo('w', '#fbf6ec', 2.6)} cx="33.4" cy="29.4" r="6.4"/><path ${trazo('w', '#fbf6ec', 2.4)} d="M14.6 29.4l5.6-10h9.8l3.4 10M20.2 19.4l4.2 10h-9.8M30 19.4l-5.6 10M18.2 16.4h4.2M30 19.4l-.8-3.8 3.2-.4"/><circle ${D} cx="14.6" cy="29.4" r="1.6"/><circle ${D} cx="33.4" cy="29.4" r="1.6"/><circle ${D} cx="24.4" cy="29.4" r="1.9"/>`],
  mapa: ['#5d7a55', `<path ${W} d="M9.6 15.2l9.4-3.2v22.6l-9.4 3.2z"/><path ${S} d="M19 12l10 3.2v22.6L19 34.6z"/><path ${W} d="M29 15.2l9.4-3.2v22.6L29 37.8z"/><path ${trazo('r', '#d96a45', 1.8)} d="M13 31.4c3.2-3.2 5.2-1 8.2-5.2s5.4-3.2 8.4-6.2 3.8-2.2 5.8-3.8" stroke-dasharray="2.4 2.2"/><circle ${R} cx="35.4" cy="16.2" r="2"/>`],
  seguro: ['#3f6476', `<path ${W} d="M24 9.6c4 2.8 8.4 4 12.6 4.2-.2 11.6-4.4 19.4-12.6 24.6C15.8 33.2 11.6 25.4 11.4 13.8 15.6 13.6 20 12.4 24 9.6z"/><path ${S} d="M24 9.6c4 2.8 8.4 4 12.6 4.2-.2 11.6-4.4 19.4-12.6 24.6z"/><path ${R} d="M22 17.2h4v4.6h4.6v4H26v4.6h-4v-4.6h-4.6v-4H22z"/>`],
  ropa: ['#3f6476', `<path ${W} d="M18 11l-8 4.4 3 6.2 3.4-1.6V37h15.2V20l3.4 1.6 3-6.2-8-4.4c-.8 2-2.8 3.4-5 3.4s-4.2-1.4-5-3.4z"/><path ${S} d="M24 14.4c2.2 0 4.2-1.4 5-3.4l8 4.4-3 6.2-3.4-1.6V37H24z"/><rect ${R} x="16.4" y="25.6" width="15.2" height="2.6"/>`],
  camara: ['#7a7468', `<path ${W} d="M18 16.2l2-3.6h8l2 3.6z"/><rect ${W} x="9" y="16" width="30" height="20" rx="3"/><path ${S} d="M9 27h30v6a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z"/><circle ${D} cx="24" cy="26" r="6.8"/><circle ${X('#5b7f95')} cx="24" cy="26" r="4.2"/><circle ${W} cx="22.4" cy="24.4" r="1.2"/><rect ${R} x="32" y="18.6" width="3.8" height="2.2" rx="1"/>`],
  pregunta: ['#6b4f8a', `<path ${W} d="M10.6 11.6h26.8a2.6 2.6 0 0 1 2.6 2.6v15a2.6 2.6 0 0 1-2.6 2.6H21.4l-6.8 5.6v-5.6h-4A2.6 2.6 0 0 1 8 29.2v-15a2.6 2.6 0 0 1 2.6-2.6z"/><path ${S} d="M8 24h32v5.2a2.6 2.6 0 0 1-2.6 2.6H21.4l-6.8 5.6v-5.6h-4A2.6 2.6 0 0 1 8 29.2z"/><path ${trazo('d', '#24473c', 2.8)} d="M20.6 17.6c.5-2.2 1.9-3.4 3.8-3.4 2.2 0 3.7 1.4 3.7 3.2 0 3-3.9 3-3.9 6"/><circle ${D} cx="24.2" cy="27.6" r="1.7"/>`],
};

function oscuro(h: string, f = 0.78): string {
  const c = [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * f));
  return '#' + c.map((n) => n.toString(16).padStart(2, '0')).join('');
}

/** Sprite con todos los iconos: un <symbol> por icono con su disco y su sombra larga (copias del dibujo en el color de la sombra). */
export const SPRITE_ICONOS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">'
  + Object.entries(DIBUJOS).map(([k, [disco, dibujo]]) => {
    const sombra = oscuro(disco);
    const vars = ['w', 's', 'd', 'r', 'x', 'y'].map((n) => `--i${n}:${sombra}`).join(';');
    let copias = '';
    for (let i = 1; i <= 26; i++) copias += `<use href="#bso-${k}" x="${i}" y="${i}"/>`;
    return `<symbol id="bsi-${k}" viewBox="0 0 48 48"><defs><g id="bso-${k}">${dibujo}</g><clipPath id="bsc-${k}"><circle cx="24" cy="24" r="23"/></clipPath></defs>`
      + `<circle cx="24" cy="24" r="23" fill="${disco}"/><g clip-path="url(#bsc-${k})" style="${vars}">${copias}</g><use href="#bso-${k}"/></symbol>`;
  }).join('') + '</svg>';

const svg = (k: string) => `<svg class="bs-icono" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#bsi-${k}"/></svg>`;
export const ICONOS: Record<string, string> = Object.fromEntries(Object.keys(DIBUJOS).map((k) => [k, svg(k)]));

/** Sustituye <i class="bs-i" data-i="nombre"></i> por el SVG del icono. */
export function conIconos(html: string): string {
  return html.replace(/<i class="bs-i" data-i="([a-z]+)"><\/i>/g, (m, n) => ICONOS[n] ?? '');
}
