'use client';
import { useMemo,useState } from 'react';
import Link from 'next/link';
import { category } from '@/lib/categoria';
export type Tarjeta = { path: string; title: string; excerpt: string; coverage: boolean; img: string; alt?: string; producto?: boolean; mapa?: string; episodios?: string; de?: string; a?: string };
// Todas las tarjetas van en el HTML (los buscadores ven todos los enlaces); «Ver más» solo muestra las ocultas.
export default function ArchiveBrowser({items,showFilters=false,mas='Ver más historias'}:{items:Tarjeta[];showFilters?:boolean;mas?:string}){
 const [query,setQuery]=useState(''); const [filter,setFilter]=useState('Todo'); const [visibleCount,setVisibleCount]=useState(18);
 const options=['Todo','América','Expedición','Ruta','Guía','Reseña','EuroVelo','Herramientas','Seguros'];
 const filtered=useMemo(() => items.filter(x => {
   const matchesCategory = filter === 'Todo' || (filter==='América' ? !!x.coverage : category(x.path) === filter);
   const matchesQuery = `${x.title} ${x.excerpt}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'));
   return matchesCategory && matchesQuery;
 }), [items,filter,query]);
 return <div className="archive-browser">
  <div className="archive-controls"><div className="archive-tabs" aria-label="Filtrar contenidos">{showFilters&&options.map(o=><button key={o} aria-pressed={filter===o} className={filter===o?'active':''} onClick={()=>{setFilter(o);setVisibleCount(18)}}>{o}</button>)}</div><label className="archive-search"><span className="sr-only">Buscar contenidos</span><input value={query} onChange={e=>{setQuery(e.target.value);setVisibleCount(18)}} placeholder="Buscar historias y guías" type="search"/></label></div>
  {filtered.length?<div className="cuaderno">{filtered.map((item,i)=><Link className="cq-item" href={item.path+'/'} key={item.path} hidden={i>=visibleCount}>
   <figure className={item.producto?'cq-producto':undefined}><img src={item.img} alt={item.alt||item.title} loading="lazy" decoding="async"/>{item.mapa&&<img className="cq-mapa" src={item.mapa} alt="" aria-hidden="true" loading="lazy"/>}</figure>
   <p className="cq-k">{category(item.path)}{item.episodios&&<> · {item.episodios}</>}</p>
   <h2>{item.title}</h2>
   {item.de&&item.a&&<p className="cq-ruta"><span>{item.de}</span><svg viewBox="0 0 60 8" aria-hidden="true"><path d="M1 4 C10 1 16 7 25 4 S40 1 49 4 S56 6 59 4"/></svg><span>{item.a}</span></p>}
   <p className="cq-ex">{item.excerpt || 'Una historia de Bikesunrise para seguir explorando sobre dos ruedas.'}</p>
   <span className="cq-leer">Leer <b aria-hidden="true">›</b></span>
  </Link>)}</div>:<p className="empty-state">No hay resultados para esta búsqueda.</p>}
  {filtered.length>visibleCount&&<button className="load-more" onClick={()=>setVisibleCount(n=>n+18)}>{mas}</button>}
 </div>
}
