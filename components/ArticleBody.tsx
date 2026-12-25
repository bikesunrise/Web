import {entries,imageFor,type Block} from '@/lib/content';
import Link from 'next/link';
import {BookOpen, ArrowUpRight} from 'lucide-react';
import {plain,heading,chaptersFor,hasContent} from '@/lib/article';
import {conIconos} from '@/lib/iconos';
import {nivelarBloques} from '@/lib/titulos';
import MapaRuta from '@/components/MapaRuta';
import {MAPAS} from '@/lib/mapas';
import {aMedida,srcsetDe,medidas,optimizarHtml} from '@/lib/imagenes';
import type React from 'react';

// Maquetación 2027 (contenido/maquetacion-2027/REGLAS.md): una columna de lectura y cada foto
// colocada según su tamaño real, sin estirarla y sin dejarla al lado de un texto que no la llena.
type Tipo = 'ancha' | 'columna' | 'lateral' | 'centrada';
const srcDe = (b: Block) => b.type === 'figure' ? String(b.value) : (String(b.value).match(/<img\b[^>]*\ssrc="([^"]+)"/)?.[1] || '');
const isPhoto = (b: Block) => b.type === 'figure' || (b.type === 'html' && /^\s*<figure[ >]/.test(String(b.value)) && /<img[ >]/.test(String(b.value)));
const isParagraph = (b: Block) => b.type === 'p' || (b.type === 'html' && /^\s*<p[ >]/.test(String(b.value)));
const words = (b: Block) => plain(Array.isArray(b.value) ? b.value.join(' ') : String(b.value)).split(/\s+/).filter(Boolean).length;

function tipoDe(src: string, palabrasDetras: number): { tipo: Tipo; w?: number } {
 const m = medidas(src);
 if (!m) return { tipo: 'columna' };
 const apaisada = m.width / m.height >= 1.2;
 if (apaisada && m.width >= 1200) return { tipo: 'ancha', w: m.width };
 if (apaisada && m.width >= 700) return { tipo: 'columna', w: m.width };
 return { tipo: palabrasDetras >= 120 ? 'lateral' : 'centrada', w: m.width };
}

export default function ArticleBody({blocks,title,guide=false,cover}:{blocks:Block[];title:string;guide?:boolean;cover?:string}){
 const chapters=chaptersFor(blocks,guide);
 const destinations=entries.filter(e=>e.kind==='journey').slice(0,6);
 const colocacion=new WeakMap<Block,{tipo:Tipo;w?:number;lado:'d'|'i'}>();
 const vistas=new Set<string>();
 let laterales=0;
 function render(b:Block,key:number):React.ReactNode{const v=b.value;const mr0=typeof v==='string'&&v.match(/class="bs-mapa-ruta" data-mapa="([a-z0-9-]+)"/);if(mr0&&MAPAS[mr0[1]])return <MapaRuta datos={MAPAS[mr0[1]]} key={key}/>;if(!hasContent(b))return null;
  const sitio=colocacion.get(b);
  if(sitio){const {tipo,w,lado}=sitio;const dentro={...b};colocacion.delete(b);return <div className={`foto foto-${tipo}${tipo==='lateral'?' foto-'+lado:''}`} style={w?{'--w':w+'px'} as React.CSSProperties:undefined} key={key}>{render(dentro,key)}</div>;}
  if(b.type==='destinations')return <div className="guide-destinations" key={key}>{destinations.map(e=><Link href={e.path+'/'} key={e.path}><img src={aMedida(imageFor(e),800)} alt="" loading="lazy" decoding="async" {...medidas(imageFor(e))}/><span>{e.title.replace('Viajar en bicicleta por ','')}<b aria-hidden="true">↗</b></span></Link>)}</div>;
  if(b.type==='html'&&typeof v==='string'){
   const mr=v.match(/class="bs-mapa-ruta" data-mapa="([a-z0-9-]+)"/);if(mr&&MAPAS[mr[1]])return <MapaRuta datos={MAPAS[mr[1]]} key={key}/>;
   if(/^\s*<(ul|ol)[ >]/.test(v))return <div className="lista" key={key} dangerouslySetInnerHTML={{__html:optimizarHtml(v)}}/>;
   return <div className={'rich-block '+(/<table[ >]/.test(v)?'table-scroll':'')+(/class="bs-/.test(v)?' bs-bloque':'')} key={key} dangerouslySetInnerHTML={{__html:optimizarHtml(conIconos(v))}}/>;
  }
  if(b.type==='h2')return <h2 key={key}>{v}</h2>;
  if(b.type==='h3')return <h3 key={key}>{v}</h3>;
  if(b.type==='h4')return <h4 key={key}>{v}</h4>;
  if(b.type==='p')return <p key={key}>{v}</p>;
  if(b.type==='blockquote')return <blockquote key={key}>{v}</blockquote>;
  if(b.type==='figure'&&typeof v==='string'&&v.startsWith('/images/'))return <figure key={key}><img src={aMedida(v,1400)} srcSet={srcsetDe(v)} sizes="(max-width: 900px) 100vw, 960px" alt={`Fotografía de ${title}`} loading="lazy" decoding="async" {...medidas(v)}/></figure>;
  if((b.type==='ul'||b.type==='ol')&&Array.isArray(v)){const Tag=b.type;return <div className="lista" key={key}><Tag>{v.map((x,j)=><li key={j}>{x}</li>)}</Tag></div>}
  return null;
 }
 // Agrupa pasos (h3 + texto corto, 3 o más) en tarjetas y modelos sueltos (h4 + una línea, 3 o más) en lista de modelos.
 function grupo(bs:Block[],i:number,n:number){let end=i;const cards:Block[][]=[];while(end<bs.length&&heading(bs[end],n)){const card=[bs[end++]];if(end<bs.length&&isParagraph(bs[end])&&plain(String(bs[end].value)).length<(n===4?260:180))card.push(bs[end++]);cards.push(card);}return {end,cards};}
 function content(bs:Block[]){const out:React.ReactNode[]=[];for(let i=0;i<bs.length;i++){
  if(heading(bs[i],3)){const {end,cards}=grupo(bs,i,3);if(cards.length>=3&&cards.every(card=>card.length>1)){out.push(<div className="chapter-cards" key={i}>{cards.map((card,j)=><div key={j}><span className="step-number">{String(j+1).padStart(2,'0')}</span>{card.map(render)}</div>)}</div>);i=end-1;continue;}}
  if(heading(bs[i],4)){const {end,cards}=grupo(bs,i,4);if(cards.length>=3){out.push(<div className="modelos" key={i}>{cards.map((card,j)=><div key={j}>{card.map(render)}</div>)}</div>);i=end-1;continue;}}
  out.push(render(bs[i],i));}return out;}
 const wordCount=blocks.reduce((n,b)=>n+words(b),0);
 const readMinutes=Math.max(1,Math.ceil(wordCount/220));
 const enCuerpo=new Set(blocks.filter(isPhoto).map(srcDe));
 function chapterBody(bs:Block[]){
  const result:React.ReactNode[]=[];let columna:Block[]=[];
  const vaciar=(k:number)=>{if(columna.length){result.push(<div className="reading-column" key={'c'+k}>{content(columna)}</div>);columna=[];}};
  for(let k=0;k<bs.length;k++){
   const b=bs[k];
   if(String(b.value).includes('class="episode-card"')){vaciar(k);let end=k+1;while(end<bs.length&&String(bs[end].value).includes('class="episode-card"'))end++;result.push(<div className="story-episodes" key={k}>{content(bs.slice(k,end))}</div>);k=end-1;continue;}
   if(!isPhoto(b)){columna.push(b);continue;}
   const src=srcDe(b);if(src&&vistas.has(src))continue;
   let end=k;const fotos:Block[]=[];while(end<bs.length&&isPhoto(bs[end])){const s=srcDe(bs[end]);if(!s||!vistas.has(s)){fotos.push(bs[end]);if(s)vistas.add(s);}end++;}
   if(fotos.length>1){vaciar(k);result.push(<div className="story-gallery" key={k}>{fotos.map((f,j)=><div className="gallery-item" key={j}>{render(f,j)}</div>)}</div>);k=end-1;continue;}
   let detras=0;for(let j=k+1;j<bs.length&&!isPhoto(bs[j])&&!heading(bs[j],3);j++)detras+=words(bs[j]);
   let {tipo,w}=tipoDe(src,detras);
   // Foto pequeña al final de un capítulo: se sube junto a los párrafos de antes si suman bastante texto para rodearla.
   let donde=columna.length;
   if(tipo==='centrada'){let acc=0,j=columna.length;while(j>0&&isParagraph(columna[j-1])&&acc<150)acc+=words(columna[--j]);if(acc>=150){tipo='lateral';donde=j;}}
   colocacion.set(b,{tipo,w,lado:tipo==='lateral'&&laterales++%2?'i':'d'});
   if(tipo==='ancha'){vaciar(k);result.push(render(b,k));}else columna.splice(donde,0,b);
  }
  vaciar(bs.length);
  return result;
 }
 return <div className="article-body editorial-body magazine-body v27">
 <div className="reading-meta"><span><BookOpen size={16} aria-hidden="true"/> {readMinutes} min de lectura</span></div>
 <div className="magazine-layout"><div className="magazine-main">
 {chapters.map((c,i)=>{
 let bs=nivelarBloques(!c.title?c.blocks.filter(b=>!isParagraph(b)||plain(String(b.value)).toLocaleLowerCase()!==title.toLocaleLowerCase()):c.blocks,c.title?2:1);
 if(!bs.length)return null;
 // La portada entra en la introducción, detrás del primer párrafo, si no sale ya en el texto.
 if(!c.title&&cover?.startsWith('/images/')&&!enCuerpo.has(cover)&&!bs.some(isPhoto)){const p=bs.findIndex(isParagraph);bs=[...bs.slice(0,p+1),{type:'figure',value:cover},...bs.slice(p+1)];}
 return <section className={'editorial-chapter '+(!c.title?'chapter-intro':'')} id={c.title?`capitulo-${i}`:undefined} key={i}>
 {c.title&&<header><span className="chapter-number">{String(i).padStart(2,'0')}</span>{c.html?<h2 dangerouslySetInnerHTML={{__html:c.html}}/>:<h2>{c.title}</h2>}</header>}
 {chapterBody(bs)}
 </section>})}
 </div>
 {chapters.some(c=>c.title)&&<aside className="reading-rail"><nav aria-label="Índice de lectura"><span className="rail-label">EN ESTE ARTÍCULO</span>{chapters.map((c,i)=>c.title&&<a href={'#capitulo-'+i} key={i}><small>{String(i).padStart(2,'0')}</small><span>{c.title}</span></a>)}<Link className="rail-explore" href="/blog/">Más historias y guías <ArrowUpRight size={16} aria-hidden="true"/></Link></nav></aside>}
 </div></div>
}
