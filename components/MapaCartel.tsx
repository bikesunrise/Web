'use client';
// Mapa «cartel» de la guía: la ruta entera dibujada como una línea sobre un fondo de papel con un paisaje
// casi invisible (referencia del Àlex: póster del Iceland Divide, con la traza en lima y los lugares
// rotulados en mayúsculas). Sin teselas ni zoom: el mapa detallado con Leaflet sigue en la guía.
// Dos composiciones: apaisada (pantallas anchas) y vertical (móvil), para que los rótulos se lean.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Punto, Poi, Segmento } from './GuiaRuta';

type Caja = { x0: number; y0: number; x1: number; y1: number };

export default function MapaCartel({ titulo, datos, track, segmentos, pueblos, km }: {
  titulo: string; datos: [string, string][]; track: Punto[]; segmentos: Segmento[]; pueblos: Poi[]; km: number | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [vertical, setVertical] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => setVertical(el.clientWidth < 720);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const W = vertical ? 600 : 1200;
  const dibujo = useMemo(() => {
    const todos: [number, number][] = [...track.map((p) => [p[0], p[1]] as [number, number]), ...segmentos.flatMap((s) => s.puntos)];
    if (!track.length) todos.push(...pueblos.map((p) => [p.lat, p.lon] as [number, number]));
    if (!todos.length) return null;
    const lats = todos.map((p) => p[0]), lons = todos.map((p) => p[1]);
    const la0 = Math.min(...lats), la1 = Math.max(...lats), lo0 = Math.min(...lons), lo1 = Math.max(...lons);
    const k = Math.cos((((la0 + la1) / 2) * Math.PI) / 180);
    const ancho = Math.max((lo1 - lo0) * k, 1e-6), alto = Math.max(la1 - la0, 1e-6);
    // en vertical la altura se ajusta a la ruta (una ruta apaisada no deja medio cartel vacío)
    // El bloque de datos va arriba a la izquierda (su caja, estimada por el largo del texto): la ruta se
    // encaja a su lado o debajo, donde quepa mayor, y ningún rótulo puede pisarlo.
    const ox = vertical ? 44 : 64, oy = vertical ? 78 : 96;
    const anchoDatos = Math.max(titulo.length * (vertical ? 24 : 27.5), ...datos.map(([et, v]) => et.length * (vertical ? 14 : 15.5) + v.length * (vertical ? 10.5 : 11.5) + 12));
    const bloque: Caja = { x0: ox - 10, y0: oy - 50, x1: Math.min(W - 10, ox + anchoDatos + 10), y1: oy + (vertical ? 80 + 32 * (datos.length - 1) : 96 + 36 * (datos.length - 1)) + 14 };
    const H = vertical ? Math.round(bloque.y1 + 30 + Math.min(560, ((W - 100) / ancho) * alto) + 60) : 760;
    const huecos: Caja[] = vertical
      ? [{ x0: 50, y0: bloque.y1 + 30, x1: W - 50, y1: H - 50 }]
      : [{ x0: Math.max(420, bloque.x1 + 50), y0: 60, x1: W - 80, y1: H - 60 }, { x0: 80, y0: bloque.y1 + 40, x1: W - 80, y1: H - 60 }];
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
    // lugares rotulados: salida, llegada y los fijos; después, los que queden separados (como mucho 8)
    const total = track.length ? track[track.length - 1][2] : 0;
    const orden = [...pueblos].sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
    const elegidos: Poi[] = track.length ? orden.filter((p, i) => i === 0 || i === orden.length - 1 || p.fijo) : orden.slice(0, 10);
    const pos = (p: Poi) => xy(p.lat, p.lon);
    for (const p of orden) {
      if (elegidos.length >= 8) break;
      const [x, y] = pos(p);
      if (elegidos.every((e) => { const [ex, ey] = pos(e); return Math.hypot(ex - x, ey - y) > (vertical ? 70 : 90); })) elegidos.push(p);
    }
    // si ningún pueblo rotulado está en la salida o la llegada, se rotulan como tales
    if (track.length) {
      const ini = track[0], fin = track[track.length - 1];
      const lejos = (lat: number, lon: number) => { const [x, y] = xy(lat, lon); return elegidos.every((e) => { const [ex, ey] = pos(e); return Math.hypot(ex - x, ey - y) > 30; }); };
      const [sx, sy] = xy(ini[0], ini[1]), [fx, fy] = xy(fin[0], fin[1]);
      const vuelta = Math.hypot(sx - fx, sy - fy) < 30; // ruta circular
      if (lejos(ini[0], ini[1])) elegidos.unshift({ tipo: 'pueblo', nombre: vuelta ? 'Salida y llegada' : 'Salida', km: 0, lat: ini[0], lon: ini[1] });
      if (!vuelta && lejos(fin[0], fin[1])) elegidos.push({ tipo: 'pueblo', nombre: 'Llegada', km: total, lat: fin[0], lon: fin[1] });
    }
    // rótulo a la derecha del punto, o a la izquierda si se sale o choca con otro ya puesto
    const puestos: Caja[] = [bloque];
    const rotPuntos: [number, number][] = elegidos.map(pos);
    const rotulos = elegidos.map((p) => {
      const [x, y] = pos(p);
      const largo = p.nombre.length * (vertical ? 11 : 10.5) + 14;
      const prueba = (izq: boolean): Caja => (izq ? { x0: x - 16 - largo, y0: y - 11, x1: x - 16, y1: y + 11 } : { x0: x + 16, y0: y - 11, x1: x + 16 + largo, y1: y + 11 });
      const choca = (b: Caja) => b.x0 < 8 || b.x1 > W - 8 || puestos.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0);
      // también choca con los puntos de los otros lugares; si no cabe a ningún lado, el lugar no se rotula
      const tapa = (b: Caja) => choca(b) || rotPuntos.some(([px, py]) => px > b.x0 - 6 && px < b.x1 + 6 && py > b.y0 - 6 && py < b.y1 + 6);
      if (tapa(prueba(false)) && tapa(prueba(true))) return null;
      const izq = tapa(prueba(false));
      puestos.push(prueba(izq));
      return { p, x, y, izq };
    }).filter((r): r is { p: Poi; x: number; y: number; izq: boolean } => !!r);
    const ext = track.length ? [xy(track[0][0], track[0][1]), xy(track[track.length - 1][0], track[track.length - 1][1])] : [];
    return {
      traza: track.length ? linea(track.map((p) => [p[0], p[1]] as [number, number]), cortes) : '',
      segs: segmentos.map((sg) => ({ nombre: sg.nombre, discontinuo: sg.discontinuo, d: linea(sg.puntos) })),
      rotulos, ext, xy, total, H,
    };
  }, [track, segmentos, pueblos, vertical, W, titulo, datos]);

  if (!dibujo) return null;
  const cursor = km != null && track.length ? track.reduce((a, b) => (Math.abs(b[2] - km) < Math.abs(a[2] - km) ? b : a)) : null;
  const [cx, cy] = cursor ? dibujo.xy(cursor[0], cursor[1]) : [0, 0];
  return (
    <div ref={ref} className={'mc' + (vertical ? ' mc--vertical' : '')}>
      <svg viewBox={`0 0 ${W} ${dibujo.H}`} role="img" aria-label={`Mapa de la ruta ${titulo}: ${dibujo.rotulos.map((r) => r.p.nombre).join(', ')}`}>
        <g className="mc-datos" transform={`translate(${vertical ? 44 : 64},${vertical ? 78 : 96})`}>
          <text className="mc-titulo">{titulo.toUpperCase()}</text>
          <text className="mc-sub" y={vertical ? 34 : 40}>LA RUTA</text>
          {datos.map(([et, v], i) => (
            <text key={et} className="mc-dato" y={(vertical ? 80 : 96) + i * (vertical ? 32 : 36)}>{et.toUpperCase()}<tspan dx="12">{v}</tspan></text>
          ))}
        </g>
        {dibujo.segs.map((sg, i) => <path key={i} d={sg.d} className={'mc-seg' + (sg.discontinuo ? ' mc-seg--disc' : '')}><title>{sg.nombre}</title></path>)}
        {dibujo.traza && <><path d={dibujo.traza} className="mc-halo" /><path d={dibujo.traza} className="mc-linea" /></>}
        {dibujo.ext.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i ? 6 : 5} className={i ? 'mc-fin' : 'mc-ini'} />)}
        {dibujo.rotulos.map(({ p, x, y, izq }) => (
          <g key={p.nombre + p.lat} className="mc-lugar">
            <circle cx={x} cy={y} r="9" className="mc-aro" />
            <circle cx={x} cy={y} r="4.5" className="mc-punto" />
            <text x={izq ? x - 18 : x + 18} y={y + 5} textAnchor={izq ? 'end' : 'start'}>{p.nombre.toUpperCase()}</text>
          </g>
        ))}
        {cursor && <circle cx={cx} cy={cy} r="9" className="mc-cursor" />}
      </svg>
    </div>
  );
}
