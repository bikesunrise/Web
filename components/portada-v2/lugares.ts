// Nombres de lugares del zoom de país, en su sitio real (pedido del Àlex, 21/12/2026): punto pequeño y nombre
// corto al lado, como en el cartel de referencia. Sustituye a los rótulos del atlas ilustrado, que se apartaban
// de su sitio para no pisar los dibujos. Datos: public/portada/lugares.json (bocetos/portada-v2/lugares.py).
// Los tamaños van en píxeles de pantalla: --u pasa de píxel a unidad del mapa y se recalcula con cada zoom.
// Escrito a mano: atlas.ts es generado.
const NS = 'http://www.w3.org/2000/svg';
const PX = { texto: 11, agua: 10.5, punto: 2.6, hueco: 4.5 };

type Lugar = [string, number | [number, number][], number | null, 'l' | 'a' | 'r'];
type Caja = [number, number, number, number];

export function iniciaLugares(raiz: HTMLElement): () => void {
  const svg = raiz.querySelector<SVGSVGElement>('svg.atlas-mundo');
  if (!svg) return () => {};
  let datos: Record<string, Lugar[]> | null = null;
  let pidiendo = false;
  let ruta: [number, number][] | null = null;
  let g: SVGGElement | null = null;
  let actual = -1;
  let espera = 0;

  const unidad = () => {
    const ancho = svg.getBoundingClientRect().width;
    return ancho ? svg.viewBox.baseVal.width / ancho : 0;
  };
  // Puntos de la ruta dibujada (una vez), para que los nombres no la pisen
  const puntosRuta = () => {
    if (ruta) return ruta;
    ruta = [];
    svg.querySelectorAll<SVGPathElement>('.am-tinta').forEach(p => {
      const L = p.getTotalLength();
      for (let s = 0; s <= L; s += Math.max(0.4, L / 600)) {
        const q = p.getPointAtLength(s);
        ruta!.push([q.x, q.y]);
      }
    });
    svg.querySelectorAll<SVGCircleElement>('.am-paradas circle').forEach(c => ruta!.push([c.cx.baseVal.value, c.cy.baseVal.value]));
    return ruta;
  };
  // Nombres de los países vecinos que siguen a la vista y la bici, en unidades del mapa
  const nombresVecinos = (): Caja[] => {
    const m = svg.getScreenCTM();
    if (!m) return [];
    const inv = m.inverse();
    const cajas: Caja[] = [];
    svg.querySelectorAll<SVGGraphicsElement>('.am-pais:not(.tapado):not(.activo) .am-nombre, .am-bici').forEach(t => {
      const r = t.getBoundingClientRect();
      if (!r.width) return;
      const a = new DOMPoint(r.left, r.top).matrixTransform(inv), b = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
      cajas.push([a.x, a.y, b.x, b.y]);
    });
    return cajas;
  };

  const coloca = () => {
    if (!g || actual < 0 || !datos) return;
    const u = unidad();
    if (!u) return;
    g.style.setProperty('--u', String(u));
    const vb = svg.viewBox.baseVal;
    const marco: Caja = [vb.x + 8 * u, vb.y + 8 * u, vb.x + vb.width - 8 * u, vb.y + vb.height - 8 * u];
    const pts = puntosRuta();
    const ocupadas: Caja[] = nombresVecinos();
    const puntos: [number, number][] = [];
    g.querySelectorAll<SVGCircleElement>('circle').forEach(c => puntos.push([c.cx.baseVal.value, c.cy.baseVal.value]));
    const solapa = (a: Caja, b: Caja) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    const nota = (c: Caja, propio?: [number, number]) => {
      const area = (c[2] - c[0]) * (c[3] - c[1]) || 1;
      let s = 0;
      for (const o of ocupadas) if (solapa(c, o) > 0) s += 100 + 100 * solapa(c, o) / area;
      for (const p of puntos) if (p !== propio && p[0] > c[0] - 2 * u && p[0] < c[2] + 2 * u && p[1] > c[1] - 2 * u && p[1] < c[3] + 2 * u) s += 40;
      for (const p of pts) if (p[0] > c[0] && p[0] < c[2] && p[1] > c[1] && p[1] < c[3]) s += 3;
      if (c[0] < marco[0] || c[2] > marco[2] || c[1] < marco[1] || c[3] > marco[3]) s += 200;
      return s;
    };
    g.querySelectorAll<SVGTextElement>('text').forEach(t => {
      const tipo = t.dataset.t as Lugar[3];
      const fs = (tipo === 'l' ? PX.texto : PX.agua) * u;
      t.style.display = '';                      // un texto oculto mide 0: se vuelve a mostrar para medirlo
      const w = t.getComputedTextLength();
      const asc = fs * 0.72, desc = fs * 0.22, hueco = (PX.punto + PX.hueco) * u;
      type Op = [number, number, 'start' | 'middle' | 'end'];
      let ops: Op[] = [];
      let propio: [number, number] | undefined;
      if (tipo === 'l') {
        const x = Number(t.dataset.x), y = Number(t.dataset.y);
        propio = puntos.find(p => p[0] === x && p[1] === y);
        ops = [[x + hueco, y + asc / 2 - desc / 2, 'start'], [x - hueco, y + asc / 2 - desc / 2, 'end'],
               [x, y - hueco - desc, 'middle'], [x, y + hueco + asc, 'middle']];
      } else if (tipo === 'a') {
        const x = Number(t.dataset.x), y = Number(t.dataset.y);
        ops = [[x, y + asc / 2, 'middle'], [x, y + 3 * hueco + asc, 'middle'], [x, y - 3 * hueco, 'middle']];
      } else {
        const q: [number, number][] = JSON.parse(t.dataset.q || '[]');
        for (const f of [0.5, 0.35, 0.65, 0.2, 0.8]) {
          const [x, y] = q[Math.min(q.length - 1, Math.round(f * (q.length - 1)))];
          ops.push([x + hueco, y + asc / 2, 'start'], [x - hueco, y + asc / 2, 'end']);
        }
      }
      let mejor: [number, Op, Caja] | null = null;
      ops.forEach((o, k) => {
        const x0 = o[2] === 'start' ? o[0] : o[2] === 'end' ? o[0] - w : o[0] - w / 2;
        const c: Caja = [x0 - u, o[1] - asc - u, x0 + w + u, o[1] + desc + u];
        const s = nota(c, propio) + k * 0.5;
        if (!mejor || s < mejor[0]) mejor = [s, o, c];
      });
      if (!mejor) return;
      const [s, o, c] = mejor as [number, Op, Caja];
      t.setAttribute('x', o[0].toFixed(2));
      t.setAttribute('y', o[1].toFixed(2));
      t.setAttribute('text-anchor', o[2]);
      // si no cabe sin pisar otro nombre o salirse del marco, mejor no ponerlo
      t.style.display = s >= 100 ? 'none' : '';
      if (s < 100) ocupadas.push(c);
    });
  };

  const monta = (i: number) => {
    g?.remove();
    g = null;
    actual = i;
    const lista = datos?.[String(i)];
    if (!lista) return;
    g = document.createElementNS(NS, 'g') as SVGGElement;
    g.setAttribute('class', 'am-lugares');
    g.setAttribute('aria-hidden', 'true');
    const html: string[] = [];
    for (const [, a, b, tipo] of lista) {
      if (tipo === 'l') html.push(`<circle cx="${a}" cy="${b}"/>`);
    }
    for (const [n, a, b, tipo] of lista) {
      const pos = tipo === 'r' ? `data-q='${JSON.stringify(a)}'` : `data-x="${a}" data-y="${b}"`;
      html.push(`<text class="${tipo === 'l' ? 'am-lugar' : 'am-lugar am-lugar--agua'}" data-t="${tipo}" ${pos}>${n}</text>`);
    }
    g.innerHTML = html.join('');
    svg.insertBefore(g, svg.querySelector('.am-bici'));
    coloca();
  };

  const actualiza = async () => {
    const foco = svg.dataset.vista === 'pais' ? svg.querySelector<SVGGElement>('.am-detalle.foco') : null;
    const i = foco ? Number(foco.dataset.i) : -1;
    if (i < 0) { if (g?.classList.contains('foco')) g.classList.remove('foco'); return; }
    if (!datos) {
      if (pidiendo) return;
      pidiendo = true;
      try { const r = await fetch('/portada/lugares.json'); if (r.ok) datos = await r.json(); } catch { /* sin nombres */ }
      pidiendo = false;
      if (!datos) return;
    }
    if (i !== actual || !g) monta(i);
    if (g && !g.classList.contains('foco')) g.classList.add('foco');
  };
  // la cámara anima el viewBox: recoloca cuando se para
  const tras = () => { clearTimeout(espera); espera = window.setTimeout(coloca, 140); };
  // (classList.add escribe el atributo aunque no cambie: se ignoran los cambios del propio grupo para no entrar en bucle)
  const mo = new MutationObserver(recs => {
    recs = recs.filter(r => !g || !g.contains(r.target));
    if (!recs.length) return;
    if (recs.some(r => r.attributeName === 'viewBox')) tras();
    if (recs.some(r => r.attributeName !== 'viewBox')) actualiza();
  });
  mo.observe(svg, { attributes: true, attributeFilter: ['data-vista', 'class', 'viewBox'], subtree: true });
  addEventListener('resize', tras);
  actualiza();
  return () => { mo.disconnect(); removeEventListener('resize', tras); clearTimeout(espera); };
}
