'use client';
// Mapa de la ruta entera al estilo de las apps de ciclismo (Strava, Ride with GPS), pedido por el Àlex:
// relieve real debajo (solo curvas de nivel, en el estilo minimalista de la referencia del Àlex, generados con contenido/relieve/guias.py a partir del
// modelo de elevación abierto Terrarium), la traza en naranja vivo con borde blanco, salida en verde,
// llegada con bandera de cuadros, marcas de kilómetro y una ficha con las cifras.
// Sin teselas ni zoom: el mapa detallado con Leaflet sigue en la guía.
// Dos composiciones: apaisada (ficha encima del mapa) y vertical (móvil, ficha arriba y mapa debajo).
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Punto, Poi, Segmento } from './GuiaRuta';

type Caja = { x0: number; y0: number; x1: number; y1: number };
type Relieve = { bbox: [number, number, number, number]; w: number; h: number; paso: number; curvas: [number, number, string][] };

export default function MapaCartel({ clave, titulo, datos, track, segmentos, pueblos, km }: {
  clave?: string; titulo: string; datos: [string, string][]; track: Punto[]; segmentos: Segmento[]; pueblos: Poi[]; km: number | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fichaRef = useRef<HTMLDivElement>(null);
  const [vertical, setVertical] = useState(false);
  // tamaño de la ficha en unidades del dibujo, para que la ruta y los rótulos no queden debajo
  const [ficha, setFicha] = useState<[number, number]>([380, 150]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const v = el.clientWidth < 720;
      setVertical(v);
      const f = fichaRef.current;
      if (f && !v) { const k = 1200 / el.clientWidth; setFicha([Math.round((f.offsetLeft + f.offsetWidth) * k), Math.round((f.offsetTop + f.offsetHeight) * k)]); }
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [relieve, setRelieve] = useState<Relieve | null>(null);
  useEffect(() => {
    if (!clave) return;
    let vivo = true;
    fetch(`/relieve/${clave}.json`).then((r) => (r.ok ? r.json() : null)).then((d) => { if (vivo) setRelieve(d); }).catch(() => {});
    return () => { vivo = false; };
  }, [clave]);

  const W = vertical ? 600 : 1200;
  const dibujo = useMemo(() => {
    const todos: [number, number][] = [...track.map((p) => [p[0], p[1]] as [number, number]), ...segmentos.flatMap((s) => s.puntos)];
    if (!track.length) todos.push(...pueblos.map((p) => [p.lat, p.lon] as [number, number]));
    if (!todos.length) return null;
    const lats = todos.map((p) => p[0]), lons = todos.map((p) => p[1]);
    const la0 = Math.min(...lats), la1 = Math.max(...lats), lo0 = Math.min(...lons), lo1 = Math.max(...lons);
    const k = Math.cos((((la0 + la1) / 2) * Math.PI) / 180);
    const ancho = Math.max((lo1 - lo0) * k, 1e-6), alto = Math.max(la1 - la0, 1e-6);
    // en horizontal la ficha tapa la esquina de arriba a la izquierda: la ruta se encaja a su lado o
    // debajo, donde quepa mayor. En vertical la ficha va fuera y la altura se ajusta a la ruta.
    const bloque: Caja = vertical ? { x0: -99, y0: -99, x1: -98, y1: -98 } : { x0: 0, y0: 0, x1: ficha[0] + 24, y1: ficha[1] + 24 };
    const H = vertical ? Math.round(Math.min(640, Math.max(300, ((W - 100) / ancho) * alto + 110))) : 760;
    const huecos: Caja[] = vertical
      ? [{ x0: 50, y0: 50, x1: W - 50, y1: H - 50 }]
      : [{ x0: Math.max(380, bloque.x1 + 40), y0: 60, x1: W - 70, y1: H - 60 }, { x0: 70, y0: bloque.y1 + 40, x1: W - 70, y1: H - 60 }];
    const escala = (c: Caja) => Math.min((c.x1 - c.x0) / ancho, (c.y1 - c.y0) / alto);
    const c = huecos.reduce((a, b) => (escala(b) > escala(a) ? b : a));
    const s = escala(c);
    const dx = c.x0 + (c.x1 - c.x0 - ancho * s) / 2, dy = c.y0 + (c.y1 - c.y0 - alto * s) / 2;
    const xy = (lat: number, lon: number): [number, number] => [dx + (lon - lo0) * k * s, dy + (la1 - lat) * s];
    const linea = (pts: [number, number][], cortes?: Set<number>) => {
      let d = '', ult: [number, number] | null = null;
      pts.forEach(([la, lo], i) => {
        const [x, y] = xy(la, lo);
        const nuevo = !ult || cortes?.has(i);
        if (!nuevo && ult && Math.hypot(x - ult[0], y - ult[1]) < 1.2 && i < pts.length - 1) return;
        d += `${nuevo ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        ult = [x, y];
      });
      return d;
    };
    // la traza se corta donde hay un hueco (dos puntos seguidos con el mismo km y distinta posición)
    const cortes = new Set<number>();
    track.forEach((p, i) => { if (i && p[2] === track[i - 1][2] && (p[0] !== track[i - 1][0] || p[1] !== track[i - 1][1])) cortes.add(i); });
    const total = track.length ? track[track.length - 1][2] : 0;
    const enKm = (q: number) => track.reduce((a, b) => (Math.abs(b[2] - q) < Math.abs(a[2] - q) ? b : a));
    // marcas de kilómetro (como mucho 9)
    const paso = [5, 10, 20, 25, 50, 100, 200].find((p) => total / p <= 9) ?? 250;
    const marcas: { km: number; x: number; y: number }[] = [];
    if (track.length) {
      for (let q = paso; q < total - paso * 0.4; q += paso) { const p = enKm(q); const [x, y] = xy(p[0], p[1]); marcas.push({ km: q, x, y }); }
    }
    // lugares rotulados: salida, llegada y los fijos; después, los que queden separados (como mucho 8)
    const orden = [...pueblos].sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
    const elegidos: Poi[] = track.length ? orden.filter((p, i) => i === 0 || i === orden.length - 1 || p.fijo) : orden.slice(0, 10);
    const pos = (p: Poi) => xy(p.lat, p.lon);
    for (const p of orden) {
      if (elegidos.length >= 8) break;
      const [x, y] = pos(p);
      if (elegidos.every((e) => { const [ex, ey] = pos(e); return Math.hypot(ex - x, ey - y) > (vertical ? 70 : 90); })) elegidos.push(p);
    }
    const ext = track.length ? [xy(track[0][0], track[0][1]), xy(track[track.length - 1][0], track[track.length - 1][1])] : [];
    const vuelta = ext.length === 2 && Math.hypot(ext[0][0] - ext[1][0], ext[0][1] - ext[1][1]) < 30; // ruta circular
    // rótulo a la derecha del punto, o a la izquierda si se sale o choca con otro ya puesto, con la ficha,
    // con los puntos de otros lugares o con las marcas de salida, llegada y km
    const puestos: Caja[] = [bloque];
    const obstaculos: [number, number][] = [...elegidos.map(pos), ...ext, ...marcas.map((m) => [m.x, m.y] as [number, number])];
    const rotulos = elegidos.map((p) => {
      const [x, y] = pos(p);
      const largo = p.nombre.length * (vertical ? 9.6 : 9.2) + 10;
      // junto a la salida o la llegada, el rótulo se aparta más para no pisar su marca
      const sep = ext.some(([ex, ey]) => Math.hypot(ex - x, ey - y) < 14) ? 18 : 12;
      const prueba = (izq: boolean): Caja => (izq ? { x0: x - sep - largo, y0: y - 10, x1: x - sep, y1: y + 10 } : { x0: x + sep, y0: y - 10, x1: x + sep + largo, y1: y + 10 });
      const choca = (b: Caja) => b.x0 < 8 || b.x1 > W - 8 || puestos.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0);
      const tapa = (b: Caja) => choca(b) || obstaculos.some(([px, py]) => (px !== x || py !== y) && px > b.x0 - 9 && px < b.x1 + 9 && py > b.y0 - 9 && py < b.y1 + 9);
      if (tapa(prueba(false)) && tapa(prueba(true))) return null;
      const izq = tapa(prueba(false));
      puestos.push(prueba(izq));
      return { p, x, y, izq, sep };
    }).filter((r): r is { p: Poi; x: number; y: number; izq: boolean; sep: number } => !!r);
    return {
      traza: track.length ? linea(track.map((p) => [p[0], p[1]] as [number, number]), cortes) : '',
      segs: segmentos.map((sg) => ({ nombre: sg.nombre, color: sg.color, discontinuo: sg.discontinuo, encima: /cerrad|cortad/i.test(sg.nombre), d: linea(sg.puntos) })),
      rotulos, ext, vuelta, marcas, xy, H,
    };
  }, [track, segmentos, pueblos, vertical, W, ficha]);

  if (!dibujo) return null;
  const cursor = km != null && track.length ? track.reduce((a, b) => (Math.abs(b[2] - km) < Math.abs(a[2] - km) ? b : a)) : null;
  const [cx, cy] = cursor ? dibujo.xy(cursor[0], cursor[1]) : [0, 0];
  // el relieve se coloca con sus esquinas: la rejilla es regular en lon/lat y el dibujo, lineal en ambas
  const rel = relieve && (() => {
    const [oe, su, es, no] = relieve.bbox;
    const [x0, y0] = dibujo.xy(no, oe), [x1, y1] = dibujo.xy(su, es);
    return { x0, y0, ancho: x1 - x0, alto: y1 - y0, t: `translate(${x0.toFixed(2)},${y0.toFixed(2)}) scale(${((x1 - x0) / relieve.w).toFixed(5)},${((y1 - y0) / relieve.h).toFixed(5)})` };
  })();
  const [sx, sy] = dibujo.ext[0] ?? [0, 0], [fx, fy] = dibujo.ext[1] ?? [0, 0];
  return (
    <div ref={ref} className={'mc' + (vertical ? ' mc--vertical' : '')}>
      <div ref={fichaRef} className="mc-ficha">
        <p className="mc-titulo">{titulo}</p>
        <dl>
          {datos.map(([et, v]) => <div key={et}><dt>{et}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <svg viewBox={`0 0 ${W} ${dibujo.H}`} role="img" aria-label={`Mapa de la ruta ${titulo} sobre el relieve: ${dibujo.rotulos.map((r) => r.p.nombre).join(', ')}`}>
        <defs>
          <pattern id="mc-cuadros" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff" /><rect width="3" height="3" fill="#1d1d1b" /><rect x="3" y="3" width="3" height="3" fill="#1d1d1b" /></pattern>
        </defs>
        {relieve && rel && (
          <g className="mc-relieve" aria-hidden="true">
            <g transform={rel.t}>
              {relieve.curvas.map(([n, maestra, d]) => <path key={n} d={d} className={maestra ? 'mc-curva mc-curva--m' : 'mc-curva'} />)}
            </g>
          </g>
        )}
        {/* segmentos con su color de la leyenda: variantes debajo de la traza; tramos cerrados o cortados,
            encima para que se vean; sin traza continua, los segmentos son la ruta y van gruesos */}
        {[false, true].map((encima) => (
          <g key={String(encima)}>
            {encima && dibujo.traza && <><path d={dibujo.traza} className="mc-borde" /><path d={dibujo.traza} className="mc-linea" /></>}
            {dibujo.segs.filter((sg) => sg.encima === encima).map((sg, i) => (
              <g key={i}>
                <path d={sg.d} className={'mc-seg-borde' + (dibujo.traza ? '' : ' mc-seg-borde--ruta')} />
                <path d={sg.d} className={'mc-seg' + (dibujo.traza ? '' : ' mc-seg--ruta') + (sg.discontinuo ? ' mc-seg--disc' : '')} style={{ stroke: sg.color }}><title>{sg.nombre}</title></path>
              </g>
            ))}
          </g>
        ))}
        {dibujo.rotulos.map(({ p, x, y, izq, sep }) => (
          <g key={p.nombre + p.lat} className="mc-lugar">
            <circle cx={x} cy={y} r="3" />
            <text x={izq ? x - sep + 1 : x + sep - 1} y={y + 5} textAnchor={izq ? 'end' : 'start'}>{p.nombre}</text>
          </g>
        ))}
        {dibujo.marcas.map((m) => (
          <g key={m.km} className="mc-km" transform={`translate(${m.x.toFixed(1)},${m.y.toFixed(1)})`}>
            <circle r={m.km >= 100 ? 10.5 : 9} />
            <text y="4" textAnchor="middle">{m.km}</text>
          </g>
        ))}
        {dibujo.ext.length === 2 && (dibujo.vuelta
          ? <g><circle cx={sx} cy={sy} r="8" className="mc-fin" fill="url(#mc-cuadros)" /><circle cx={sx} cy={sy} r="3.5" className="mc-ini-c" /></g>
          : <>
              <circle cx={fx} cy={fy} r="7.5" className="mc-fin" fill="url(#mc-cuadros)" />
              <circle cx={sx} cy={sy} r="6.5" className="mc-ini" />
            </>)}
        {cursor && <circle cx={cx} cy={cy} r="8" className="mc-cursor" />}
      </svg>
      {relieve && <p className="mc-nota">Relieve: curvas cada {relieve.paso} m · modelo de elevación abierto (Mapzen Terrarium)</p>}
    </div>
  );
}
