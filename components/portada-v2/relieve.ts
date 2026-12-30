// Relieve del atlas al acercarse a un país. 21/12/2026: curvas de nivel reales. 30/12/2026: el Àlex lo quiso más
// minimalista y serio, como su cartel de referencia (Iceland Divide): ahora es solo el sombreado real del terreno,
// muy tenue, sin curvas. Lo genera contenido/relieve/paises.py en public/portada/relieve/<i>.webp (la caja, en <i>.json).
// Se carga solo el del país enfocado, la primera vez que se enfoca. Escrito a mano: atlas.ts es generado.
const LON0 = -135, LAT1 = 64, K = Math.cos((20 * Math.PI) / 180), SX = 1448 / ((108 - LON0) * K);
const P = (lon: number, lat: number): [number, number] => [(lon - LON0) * K * SX, (LAT1 - lat) * SX];
const NS = 'http://www.w3.org/2000/svg';

type Relieve = { bbox: [number, number, number, number]; w: number; h: number; curvas: [number, number, string][] };

export function iniciaRelieve(raiz: HTMLElement): () => void {
  const svg = raiz.querySelector<SVGSVGElement>('svg.atlas-mundo');
  if (!svg) return () => {};
  const ancla = svg.querySelector('.am-fondo');   // encima de la tierra, debajo de dibujos, ruta y rótulos
  const hechos = new Map<number, SVGGElement>();
  const pidiendo = new Set<number>();
  const pinta = async (i: number) => {
    if (hechos.has(i) || pidiendo.has(i)) return;
    pidiendo.add(i);
    try {
      const r = await fetch(`/portada/relieve/${i}.json`);
      if (!r.ok) return;
      const d: Relieve = await r.json();
      const [oe, su, es, no] = d.bbox;
      const [x0, y0] = P(oe, no), [x1, y1] = P(es, su);
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'am-relieve');
      g.dataset.i = String(i);
      g.setAttribute('aria-hidden', 'true');
      const c = document.createElementNS(NS, 'g');
      c.setAttribute('transform', `translate(${x0},${y0}) scale(${(x1 - x0) / d.w},${(y1 - y0) / d.h})`);
      const im = document.createElementNS(NS, 'image');
      im.setAttribute('href', `/portada/relieve/${i}.webp`);
      im.setAttribute('width', String(d.w));
      im.setAttribute('height', String(d.h));
      im.setAttribute('preserveAspectRatio', 'none');
      im.setAttribute('class', 'am-sombra');
      c.append(im);
      g.append(c);
      svg.insertBefore(g, ancla);
      hechos.set(i, g);
      actualiza();
    } catch { /* sin relieve, el mapa sigue igual */ } finally { pidiendo.delete(i); }
  };
  const caja = raiz.querySelector<HTMLElement>('.mapa-caja');
  const actualiza = () => {
    // la cabecera del cartel (portada-mapa-cartel.css) solo con el mundo entero a la vista
    caja?.classList.toggle('vista-mundo', svg.dataset.vista === 'mundo');
    const pais = svg.dataset.vista === 'pais';
    const foco = svg.querySelector<SVGGElement>('.am-detalle.foco');
    const i = pais && foco ? Number(foco.dataset.i) : -1;
    hechos.forEach((g, k) => g.classList.toggle('foco', k === i));
    if (i >= 0) pinta(i);
  };
  const mo = new MutationObserver(actualiza);
  mo.observe(svg, { attributes: true, attributeFilter: ['data-vista', 'class'], subtree: true });
  actualiza();
  return () => mo.disconnect();
}
