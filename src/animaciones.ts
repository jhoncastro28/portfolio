import { useEffect } from "react";

/*
 * Animación activa en cada espacio del sitio. Para rotarlas, cambia un valor y guarda:
 *   link    enlaces del menú       "ink-wipe" | "underline"
 *   cta     botones de contacto        "color-wipe" | "fill-up"
 *   arrow   flechas en recuadro    "diagonal" | "nudge-right" | "rotate-45"
 *   reveal  textos al hacer scroll "slide-up" | "fade-up" | "none"
 *   titulo  títulos grandes        "letras" | "barrido" | "none"
 *   media   portadas grandes       "parallax" | "scale-in" | "none"
 *   punto   punto verde del nombre "stamp" | "fade" | "none"
 */
interface Animaciones {
  link: "ink-wipe" | "underline";
  cta: "color-wipe" | "fill-up";
  arrow: "diagonal" | "nudge-right" | "rotate-45";
  reveal: "slide-up" | "fade-up" | "none";
  titulo: "letras" | "barrido" | "none";
  media: "parallax" | "scale-in" | "none";
  punto: "stamp" | "fade" | "none";
}

export const ANIM: Animaciones = {
  link: "ink-wipe",
  cta: "color-wipe",
  arrow: "diagonal",
  reveal: "slide-up",
  titulo: "letras",
  media: "parallax",
  punto: "stamp",
};

/** Publica las variantes como data-anim-* en el body; el CSS decide con ellas. */
export function activarAnimaciones() {
  for (const [espacio, variante] of Object.entries(ANIM)) document.body.setAttribute(`data-anim-${espacio}`, variante);
}

/** Cuánto ha entrado un elemento en pantalla: 0 al asomar, 1 en su sitio. `previo` es su desplazamiento actual. */
const avance = (el: HTMLElement, previo: number, tramo: number) =>
  Math.min(Math.max((innerHeight - (el.getBoundingClientRect().top - previo)) / (innerHeight * tramo), 0), 1);

/**
 * Movimiento ligado al scroll.
 * [data-sube="17"] sube esos píxeles hasta su sitio. [data-media] mueve la imagen dentro de su marco.
 */
export function useMovimiento(pagina: string) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const corte = new AbortController();
    const textos = ANIM.reveal === "none" ? [] : [...document.querySelectorAll<HTMLElement>("[data-sube]")];
    const fotos = ANIM.media === "none" ? [] : [...document.querySelectorAll<HTMLElement>("[data-media]")];
    const previos = new Map<HTMLElement, number>();
    let cuadro = 0, ojo: IntersectionObserver | undefined;

    if (ANIM.reveal === "fade-up") {
      ojo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visto"); }), { threshold: 0.1 });
      textos.forEach((t) => ojo!.observe(t));
    }

    const mover = () => {
      cuadro = 0;
      // Primero se mide todo y después se escribe, para no forzar recálculos
      const pasos = ANIM.reveal === "slide-up"
        ? textos.map((t) => (1 - avance(t, previos.get(t) ?? 0, 0.4)) * Number(t.dataset.sube)) : [];
      const marcos = fotos.map((f) => 1 - avance(f, 0, 0.8));
      pasos.forEach((y, i) => {
        if (previos.get(textos[i]) === y) return;
        previos.set(textos[i], y);
        textos[i].style.transform = y ? `translateY(${y}px)` : "";
      });
      marcos.forEach((p, i) => fotos[i].style.setProperty("--p", String(p)));
    };
    const pedir = () => { cuadro ||= requestAnimationFrame(mover); };
    addEventListener("scroll", pedir, { passive: true, signal: corte.signal });
    addEventListener("resize", pedir, { signal: corte.signal });
    mover();
    return () => { corte.abort(); ojo?.disconnect(); cancelAnimationFrame(cuadro); };
  }, [pagina]);
}
