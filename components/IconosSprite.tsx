import { SPRITE_ICONOS } from '@/lib/iconos';
/** Dibujos de los iconos (lib/iconos.ts). Va una vez en cada página que los usa. */
export default function IconosSprite() {
  // sin display:none: los recortes (clipPath) de dentro no funcionarían
  return <div aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} dangerouslySetInnerHTML={{ __html: SPRITE_ICONOS }} />;
}
