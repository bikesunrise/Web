// Evita saltos de nivel en los títulos (p. ej. h2 → h4): cada título baja como mucho un nivel
// respecto al anterior. Lo exigen los lectores de pantalla y lo revisa Google. Sin datos: vale en cliente.
import type { Block } from './content';

export function nivelarHtml(html: string, previo: number): { html: string; ultimo: number } {
  if (!/<h[2-6][\s>]/.test(html)) return { html, ultimo: previo };
  let ultimo = previo;
  const pila: number[] = [];
  const out = html.replace(/<(\/?)h([2-6])(\b[^>]*)>/g, (_m, cierre: string, n: string, resto: string) => {
    if (cierre) return `</h${pila.pop() ?? n}>`;
    const nivel = Math.max(2, Math.min(Number(n), ultimo + 1));
    pila.push(nivel);
    ultimo = nivel;
    return `<h${nivel}${resto}>`;
  });
  return { html: out, ultimo };
}

export function nivelarBloques(bloques: Block[], previo: number): Block[] {
  let ultimo = previo;
  return bloques.map((b) => {
    const m = /^h([2-6])$/.exec(b.type);
    if (m) {
      const nivel = Math.max(2, Math.min(Number(m[1]), ultimo + 1));
      ultimo = nivel;
      return nivel === Number(m[1]) ? b : { ...b, type: 'h' + nivel };
    }
    if (b.type === 'html' && typeof b.value === 'string') {
      const r = nivelarHtml(b.value, ultimo);
      ultimo = r.ultimo;
      return r.html === b.value ? b : { ...b, value: r.html };
    }
    return b;
  });
}
