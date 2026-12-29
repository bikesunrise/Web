// Tarjetas de /rutas/: datos de cada guía (lib/guias.ts) o de la ficha de la EuroVelo, y su tipo y días (lib/rutas-filtro.ts).
import { byPath, imageFor } from './content';
import { aMedida } from './imagenes';
import { GUIAS } from './guias';
import { RUTAS_FILTRO, COMPARATIVAS, type TipoRuta } from './rutas-filtro';
import REGIONES from '@/data/regiones.json';

export type TarjetaRuta = {
  path: string; title: string; img: string; tipo: TipoRuta; lugar?: string;
  km?: string; diasTxt?: string; dias?: [number, number]; dificultad?: number;
};

const fichaArticulo = (path: string) => {
  const html = (byPath.get(path)?.blocks || []).map(b => (typeof b.value === 'string' ? b.value : '')).join('');
  const datos: Record<string, string> = {};
  for (const m of html.matchAll(/data-i="([^"]+)"><\/i><span>[^<]*<\/span><strong>([^<]+)<\/strong>/g)) datos[m[1]] ??= m[2];
  return datos;
};

const textoDias = ([a, b]: [number, number]) => (a === b ? `${a} ${a === 1 ? 'día' : 'días'}` : `${a} a ${b} días`);

export function tarjetasRutas(): TarjetaRuta[] {
  return RUTAS_FILTRO.flatMap(r => {
    const e = byPath.get(r.path);
    if (!e) return [];
    const g = GUIAS[r.path];
    const dato = (n: string) => g?.ficha.stats.find(s => s[0] === n)?.[2];
    const ficha = g ? {} : fichaArticulo(r.path);
    return [{
      path: r.path,
      title: e.title,
      img: aMedida(imageFor(e), 800),
      tipo: r.tipo,
      lugar: g?.ficha.lugar ?? ficha.mapa,
      km: r.kmTxt ?? dato('distancia') ?? ficha.distancia,
      diasTxt: r.diasTxt ?? (r.dias ? textoDias(r.dias) : undefined),
      dias: r.dias,
      dificultad: g?.ficha.dificultad?.total,
    }];
  });
}

export function comparativas() {
  return COMPARATIVAS.flatMap(p => { const e = byPath.get(p); return e ? [{ path: p, title: e.title }] : []; });
}

// Índices por región (contenido/hubs/regiones.py)
export function regionesRutas() {
  return REGIONES.flatMap(r => (byPath.get(r.path) ? [{ path: r.path, title: r.nombre }] : []));
}
