/*
 * Animación activa en cada espacio del sitio. Para rotarlas, cambia un valor y guarda:
 *   link    enlaces del menú       "ink-wipe" | "underline"
 *   cta     botones de contacto        "color-wipe" | "fill-up"
 *   arrow   flechas en recuadro    "diagonal" | "nudge-right" | "rotate-45"
 *   reveal  textos al hacer scroll "slide-up" | "fade-up" | "none"
 *   titulo  títulos grandes        "letras" | "barrido" | "none"
 *   media   portadas grandes       "parallax" | "scale-in" | "none"
 *   foto    retrato de la portada  "emerge" | "fade" | "none"
 *   malla   líneas sobre el retrato "cursor" | "none"
 *   punto   punto verde del nombre "stamp" | "fade" | "none"
 */
interface Animaciones {
  link: "ink-wipe" | "underline";
  cta: "color-wipe" | "fill-up";
  arrow: "diagonal" | "nudge-right" | "rotate-45";
  reveal: "slide-up" | "fade-up" | "none";
  titulo: "letras" | "barrido" | "none";
  media: "parallax" | "scale-in" | "none";
  foto: "emerge" | "fade" | "none";
  malla: "cursor" | "none";
  punto: "stamp" | "fade" | "none";
}

export const ANIM: Animaciones = {
  link: "ink-wipe",
  cta: "color-wipe",
  arrow: "diagonal",
  reveal: "slide-up",
  titulo: "letras",
  media: "parallax",
  foto: "emerge",
  malla: "cursor",
  punto: "stamp",
};

/** Publica las variantes como data-anim-* en el body; el CSS decide con ellas. */
export function activarAnimaciones() {
  for (const [espacio, variante] of Object.entries(ANIM)) document.body.setAttribute(`data-anim-${espacio}`, variante);
}
