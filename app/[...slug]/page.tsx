import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArchiveBrowser from '@/components/ArchiveBrowser';
import { tarjetaDe } from '@/lib/tarjetas';
import RutasBrowser from '@/components/RutasBrowser';
import { tarjetasRutas, comparativas, regionesRutas } from '@/lib/tarjetas-rutas';
import FotoPortada from '@/components/FotoPortada';
import { aMedida, srcsetDe, medidas } from '@/lib/imagenes';
import DatosEstructurados from '@/components/DatosEstructurados';
import { titulo, absoluta, SIN_INDICE, CANONICA, AUTOR, EDITOR, SITIO, MODIFICADO, faqDe } from '@/lib/seo';
import type { Entry } from '@/lib/content';
import ArticleRoadmap,{ArticleSummary} from '@/components/ArticleRoadmap';
import ArticleBody from '@/components/ArticleBody';
import ContactForm from '@/components/ContactForm';
import GearBrowser from '@/components/GearBrowserLazy';
import GuiaRuta from '@/components/GuiaRuta';
import PatronHex from '@/components/PatronHex';
import { tonoDe } from '@/lib/tonos';
import {GUIAS} from '@/lib/guias';
import REGIONES from '@/data/regiones.json';
import HistoriaV2, { heroIlustrado } from '@/components/HistoriaV2';
import '../portada-v2.css';
import '../historia-v2.css';
import MaterialRuta from '@/components/MaterialRuta';
import {entries,byPath,archiveSources,archiveItems,imageFor,heroFor,category} from '@/lib/content';
type Props={params:Promise<{slug:string[]}>};
export function generateStaticParams(){return entries.map(e=>({slug:e.path.split('/').filter(Boolean)}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params; const e=byPath.get('/'+slug.join('/')); if(!e)return {title:'Página no encontrada',robots:{index:false}};
 const t=e.path==='/viajar'?'Guías para viajar en bicicleta':e.title; const img=absoluta(aMedida(imageFor(e),1400)); const desc=e.excerpt?.slice(0,160)||`Explora ${e.title} en Bikesunrise.`;
 return {title:titulo(t),description:desc,alternates:{canonical:(CANONICA[e.path]||e.path)+'/'},openGraph:{title:t,description:desc,url:e.path+'/',type:e.kind==='article'||e.kind==='journey'?'article':'website',images:[{url:img,alt:heroFor(e)?.alt||e.title}]},twitter:{card:'summary_large_image',title:t,description:desc,images:[img]},robots:SIN_INDICE.has(e.path)?{index:false,follow:true}:e.blocks.length || e.kind==='archive'?undefined:{index:false,follow:false}}}
// índices que llevan texto propio debajo de la lista (contenido/hubs/seguros.py)
const ARCHIVO_CON_TEXTO=new Set(['/seguros']);
// hero de los artículos: papel con veta orgánica, un color por artículo (fijo según su dirección) para dar variedad
const MAS:Record<string,string>={'/resenas':'Ver más reseñas','/rutas':'Ver más rutas','/eurovelo':'Ver más rutas','/viajar':'Ver más guías','/herramientas':'Ver más guías','/seguros':'Ver más guías'};
const MIGAS:Record<string,[string,string]>={viajes:['/portfolio/viajes','Expediciones'],rutas:['/rutas','Rutas'],resenas:['/resenas','Reseñas'],eurovelo:['/eurovelo','EuroVelo'],viajar:['/viajar','Viajar en bicicleta'],herramientas:['/herramientas','Herramientas'],seguros:['/seguros','Seguros']};
function ldDe(e:Entry){
 const partes=e.path.split('/').filter(Boolean); const padre=partes.length>1?MIGAS[partes[0]]:undefined;
 const migas=[['/','Inicio'],...(padre?[padre]:[]),[e.path+'/',e.title]].map(([u,n],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITIO+(u.endsWith('/')?u:u+'/')}));
 const out:object[]=[{'@type':'BreadcrumbList',itemListElement:migas}];
 const legal=/aviso-legal|privacidad|cookies|contacto/.test(e.path);
 if((e.kind==='article'||e.kind==='journey'||e.kind==='page')&&e.blocks.length&&!legal)out.push({'@type':'Article',headline:e.title.slice(0,110),description:e.excerpt?.slice(0,200)||undefined,image:[absoluta(aMedida(imageFor(e),1400))],...(e.date?{datePublished:e.date,dateModified:MODIFICADO[e.path]||e.date}:{}),author:AUTOR,publisher:EDITOR,mainEntityOfPage:SITIO+e.path+'/',inLanguage:'es'});
 const faq=legal?undefined:faqDe(e.blocks.map(b=>String((b as {value?:unknown}).value??'')));if(faq)out.push(faq);
 if(e.kind==='archive')out.push({'@type':'CollectionPage',name:e.title,url:SITIO+e.path+'/',inLanguage:'es',isPartOf:{'@type':'WebSite',name:'Bikesunrise',url:SITIO+'/'}});
 return out;
}
export default async function ContentPage(props:Props){const {slug}=await props.params;const entry=byPath.get('/'+slug.join('/'));if(!entry)notFound();return <>{await Pagina(props)}<DatosEstructurados datos={ldDe(entry)}/></>}
async function Pagina({params}:Props){const {slug}=await params;const path='/'+slug.join('/');const entry=byPath.get(path)!;
 if(path==='/material-para-bikepacking')return <><Header/><main id="contenido"><GearBrowser/></main><Footer/></>;
 const isArchive=!!archiveSources[path] || entry.kind==='archive';
 if(path==='/contacto')return <><Header/><main id="contenido" className="inner-page contact-page"><section className="archive-hero editorial-hero hx contact-hero" data-hx={tonoDe(path)}><div><span className="section-kicker">BIKESUNRISE / CONTACTO</span><h1>Nos vemos en el camino</h1><p>¿Tienes una pregunta sobre viajar en bicicleta, una propuesta o una historia que compartir? Escríbeme.</p></div><PatronHex/></section><div className="contact-layout"><div><h2>Hablemos de aventuras.</h2><p>Una conversación puede ser el comienzo de un viaje. También puedes seguir el camino en <a href="https://www.instagram.com/bikesunrise/" target="_blank" rel="noopener noreferrer">Instagram ↗</a> y <a href="https://www.youtube.com/@Bikesunrise" target="_blank" rel="noopener noreferrer">YouTube ↗</a>.</p></div><ContactForm/></div></main><Footer/></>;
 if(String(entry.kind)==='journey')return <><Header overlay={!heroIlustrado(path.split('-por-').pop()||'')}/><main id="contenido"><HistoriaV2 entry={entry}/></main></>;
 const illustratedStory=entry.kind==='journey'||path.startsWith('/rutas/')||path.startsWith('/eurovelo/');
 const intro=path==='/viajar-en-bicicleta'?'Todo lo que necesitas para viajar en bicicleta: cómo preparar tu primera ruta, elegir el material y organizar la vida en el camino.':entry.excerpt;
 const related=entries.filter(x=>x.path!==path && x.kind==='article' && x.path.split('/')[1]===path.split('/')[1]).slice(0,3);
 if(isArchive)return <><Header/><main id="contenido" className="inner-page archive-page"><section className={"archive-hero editorial-hero hx"+(path==='/rutas'?' archive-hero--corto':'')} data-hx={tonoDe(path)}><div><span className="section-kicker">BIKESUNRISE / EXPLORAR</span><h1>{entry.title}</h1><p>{entry.excerpt || 'Experiencias reales, rutas para descubrir y conocimiento acumulado en el camino.'}</p></div><PatronHex/></section><div className="archive-content">{path==='/rutas'?<RutasBrowser items={tarjetasRutas()} comparativas={comparativas()} regiones={regionesRutas()}/>:<ArchiveBrowser items={archiveItems(path).map(tarjetaDe)} showFilters={path==='/blog'} mas={MAS[path]}/>}</div>{ARCHIVO_CON_TEXTO.has(path)&&entry.blocks.length>0&&<div className="article-layout archive-guia"><article><ArticleBody blocks={entry.blocks} title={entry.title}/></article></div>}</main><Footer/></>;
 if(GUIAS[path]){const vals=entry.blocks.map(b=>typeof b.value==='string'?b.value:'');const dato=(g:typeof GUIAS[string],n:string)=>g.ficha.stats.find(s=>s[0]===n)?.[2];
  // más rutas: primero el índice de su región y las otras guías de esa región, luego el resto de guías y de artículos de rutas
  const reg=(REGIONES as {path:string;nombre:string;guias:string[]}[]).find(r=>r.guias.includes(path));
  const orden=(x:Entry)=>x.path===reg?.path?0:reg?.guias.includes(x.path)?1:GUIAS[x.path]?2:3;
  const rel=entries.filter(x=>x.path!==path&&x.kind==='article'&&x.path.startsWith('/rutas/')).sort((a,b)=>orden(a)-orden(b)).slice(0,4).map(x=>{const g=GUIAS[x.path];return {path:x.path,title:x.title,image:aMedida(imageFor(x),400),lugar:g?.ficha.lugar??(reg&&x.path===reg.path?`Todas las rutas de ${reg.nombre}`:undefined),datos:g?[dato(g,'distancia'),((d)=>d&&/^(de )?\d+( (a|o) \d+)?$/i.test(d.trim())?d+(d.trim()==='1'?' día':' días'):d)(dato(g,'dias'))].filter((d):d is string=>!!d):[]}});
  return <><Header overlay/><main id="contenido" className="guia-pagina"><GuiaRuta tono={tonoDe(path)} clave={path.split('/').pop()} guia={GUIAS[path]} titulo={entry.title} portada={imageFor(entry)} portadaImg={{src:aMedida(imageFor(entry),1400),srcSet:srcsetDe(imageFor(entry)),sizes:'100vw',...medidas(imageFor(entry))}} portadaCredito={heroFor(entry)} faqHtml={vals.find(v=>v.includes('bs-faq'))} conclusionHtml={vals.find(v=>v.includes('Mi conclusión'))} relacionadas={rel}/><div className="gr-columna material-ruta-guia"><MaterialRuta path={path}/></div></main><Footer/></>;}
 return <><Header/><main id="contenido" className={"inner-page article-page"+(illustratedStory?" illustrated-story":"")}><div className="article-top editorial-hero hx" data-hx={tonoDe(path)}><div className="article-heading">{(()=>{const m=entry.kind==='journey'?MIGAS.viajes:MIGAS[path.split('/')[1]]||['/blog','Historias y guías'];return <Link className="breadcrumb" href={m[0]+'/'}>← {m[1]}</Link>})()}<span className="article-category">{category(path)} {entry.date && `· ${entry.date}`}</span><h1>{entry.title}</h1>{intro&&<p>{intro}</p>}</div><PatronHex/><ArticleRoadmap entry={entry}/></div><ArticleSummary entry={entry}/>
 <div className="article-layout"><article><ArticleBody blocks={entry.blocks} title={entry.title} cover={entry.image || undefined} guide={path==='/viajar-en-bicicleta'}/>{!entry.blocks.length&&<p className="article-empty">Contenido pendiente de revisión editorial antes de publicar esta página.</p>}</article></div>
 <MaterialRuta path={path} titulo={path.startsWith('/rutas/')?'Material para esta ruta':'Reseñas de este material'}/>
 {related.length>0&&<section className="indice-rel" aria-labelledby="seguir-t"><h2 id="seguir-t">Seguir explorando</h2><div className="indice-rel-lista">{related.map(x=><Link className="indice-fila" href={x.path+'/' } key={x.path}><img src={aMedida(imageFor(x),400)} alt="" loading="lazy" decoding="async"/><span className="indice-txt"><strong>{x.title}</strong><span className="indice-lugar">{category(x.path)}</span></span><span className="indice-flecha" aria-hidden="true">→</span></Link>)}</div></section>}
 </main><Footer/></>}
