// Colores corporativos de las cabeceras con patrón hexagonal (hex-fino.svg, bocetos/cabeceras/hex_fino.py).
// Cada página toma uno fijo según su ruta, así la web va cambiando de color sin que una página parpadee.
export const TONOS = ['bosque', 'teja', 'pizarra', 'oliva', 'tierra'] as const;
export type Tono = (typeof TONOS)[number];
export const tonoDe = (ruta: string): Tono => TONOS[[...ruta].reduce((n, c) => n + c.charCodeAt(0), 0) % TONOS.length];
