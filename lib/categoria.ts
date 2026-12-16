// Categoría visible de una entrada según su ruta. Sin datos: se puede usar en componentes de cliente.
export function category(path: string) {
  const first = path.split('/')[1];
  return ({viajes:'Expedición',rutas:'Ruta',resenas:'Reseña',eurovelo:'EuroVelo',seguros:'Seguros',herramientas:'Herramientas',viajar:'Guía'} as Record<string,string>)[first] || 'Guía';
}
