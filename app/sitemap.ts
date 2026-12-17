import { SIN_INDICE, CANONICA, MODIFICADO } from '@/lib/seo';
export const dynamic='force-static';
import type { MetadataRoute } from 'next';import {entries} from '@/lib/content';import tipos from '@/data/material-tipos.json';
export default function sitemap():MetadataRoute.Sitemap{return [{url:'https://bikesunrise.com/',priority:1},...entries.filter(x=>!SIN_INDICE.has(x.path)&&!CANONICA[x.path]&&(x.blocks.length||x.kind==='archive')).map(x=>({url:'https://bikesunrise.com'+x.path+'/',lastModified:(MODIFICADO[x.path]||x.date)?new Date(MODIFICADO[x.path]||x.date):undefined,priority:x.kind==='archive'?.7:.6})),...tipos.map(t=>({url:`https://bikesunrise.com/material/${t.slug}/`,priority:.7}))]}
