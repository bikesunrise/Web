'use client';
// Listado de /rutas/ con dos filtros: tipo de ruta y días disponibles. Todas las tarjetas van en el HTML
// (los buscadores ven todos los enlaces); el filtro solo oculta y guarda la elección en la URL (?tipo=&dias=).
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { TIPOS, DIAS, type TipoRuta } from '@/lib/rutas-filtro';
import type { TarjetaRuta } from '@/lib/tarjetas-rutas';

const NOMBRE_TIPO = Object.fromEntries(TIPOS.map(t => [t.id, t.nombre])) as Record<TipoRuta, string>;

export default function RutasBrowser({ items, comparativas, regiones = [] }: { items: TarjetaRuta[]; comparativas: { path: string; title: string }[]; regiones?: { path: string; title: string }[] }) {
  const [tipo, setTipo] = useState<string>('');
  const [dias, setDias] = useState<string>('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get('tipo') || '', d = q.get('dias') || '';
    if (TIPOS.some(x => x.id === t)) setTipo(t);
    if (DIAS.some(x => x.id === d)) setDias(d);
  }, []);

  const cambia = (t: string, d: string) => {
    setTipo(t); setDias(d);
    const q = new URLSearchParams();
    if (t) q.set('tipo', t);
    if (d) q.set('dias', d);
    window.history.replaceState(null, '', window.location.pathname + (q.size ? '?' + q : ''));
  };

  const rango = DIAS.find(x => x.id === dias);
  const visibles = useMemo(() => items.filter(r => {
    if (tipo && r.tipo !== tipo) return false;
    if (!rango) return true;
    if (!r.dias) return rango.id === '10+'; // EuroVelo: rutas de miles de km
    return r.dias[0] <= rango.a && r.dias[1] >= rango.de;
  }), [items, tipo, rango]);

  const cuenta = (t: string, d: string) => items.filter(r => {
    const rg = DIAS.find(x => x.id === d);
    if (t && r.tipo !== t) return false;
    if (!rg) return true;
    if (!r.dias) return rg.id === '10+';
    return r.dias[0] <= rg.a && r.dias[1] >= rg.de;
  }).length;

  return <div className="rutas-browser">
    <div className="rf-filtros">
      <div className="rf-grupo" role="group" aria-label="Tipo de ruta">
        <span className="rf-et">Tipo de ruta</span>
        <div>
          <button aria-pressed={!tipo} onClick={() => cambia('', dias)}>Todas</button>
          {TIPOS.map(t => <button key={t.id} aria-pressed={tipo === t.id} disabled={!cuenta(t.id, dias)} onClick={() => cambia(tipo === t.id ? '' : t.id, dias)}>
            {t.nombre} <small>{cuenta(t.id, dias)}</small></button>)}
        </div>
      </div>
      <div className="rf-grupo" role="group" aria-label="Días que tienes">
        <span className="rf-et">¿Cuántos días tienes?</span>
        <div>
          <button aria-pressed={!dias} onClick={() => cambia(tipo, '')}>Da igual</button>
          {DIAS.map(d => <button key={d.id} aria-pressed={dias === d.id} disabled={!cuenta(tipo, d.id)} onClick={() => cambia(tipo, dias === d.id ? '' : d.id)}>
            {d.nombre} <small>{cuenta(tipo, d.id)}</small></button>)}
        </div>
      </div>
      <p className="rf-total" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'ruta' : 'rutas'}
        {(tipo || dias) && <button className="rf-quitar" onClick={() => cambia('', '')}>Quitar filtros</button>}
      </p>
    </div>

    <div className="cuaderno">
      {items.map(r => {
        const ver = visibles.includes(r);
        return <Link className="cq-item rf-item" href={r.path + '/'} key={r.path} hidden={!ver}>
          <figure><img src={r.img} alt={r.title} loading="lazy" decoding="async" /></figure>
          <p className="cq-k">{NOMBRE_TIPO[r.tipo]}</p>
          <h2>{r.title}</h2>
          {r.lugar && <p className="rf-lugar">{r.lugar}</p>}
          <ul className="rf-datos">
            {r.km && <li>{r.km}</li>}
            {r.diasTxt && <li>{r.diasTxt}</li>}
            {r.dificultad != null && <li>Dificultad {r.dificultad}/10</li>}
          </ul>
          <span className="cq-leer">Ver la guía <b aria-hidden="true">›</b></span>
        </Link>;
      })}
    </div>
    {!visibles.length && <p className="empty-state">No hay rutas con estos filtros. <button className="rf-quitar" onClick={() => cambia('', '')}>Quitar filtros</button></p>}

    <nav className="rf-comparativas" aria-label="Comparativas de rutas">
      <h2>Para comparar rutas</h2>
      <ul>{comparativas.map(c => <li key={c.path}><Link href={c.path + '/'}>{c.title}</Link></li>)}</ul>
    </nav>
    {regiones.length > 0 && <nav className="rf-comparativas" aria-label="Rutas por regiones">
      <h2>Rutas por regiones</h2>
      <ul>{regiones.map(c => <li key={c.path}><Link href={c.path + '/'}>{c.title}</Link></li>)}</ul>
    </nav>}
  </div>;
}
