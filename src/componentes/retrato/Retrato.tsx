import { useEffect, useRef } from "react";
import { ANIM } from "@/config/animaciones";
import { useMedia } from "@/hooks/useMedia";
import foto from "@/recursos/fotos/jhon.webp";
import { iniciarMalla } from "./malla";

/** Foto de la portada. Con mouse, una malla cubre la portada y se abre alrededor del cursor; en pantallas táctiles, solo la foto. */
export function Retrato() {
  const img = useRef<HTMLImageElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const palabra = useRef<HTMLSpanElement>(null);
  const conMouse = useMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const conMalla = conMouse && ANIM.malla === "cursor";

  useEffect(() => (conMalla ? iniciarMalla(lienzo.current!, img.current!, palabra.current!) : undefined), [conMalla]);

  return (
    <>
      <img ref={img} className="hero-foto" src={foto} width="1728" height="1840" alt="Retrato de Jhon Castro" fetchPriority="high" />
      {conMalla && <><canvas ref={lienzo} className="hero-malla" aria-hidden="true" /><span ref={palabra} className="hero-palabra" aria-hidden="true" /></>}
    </>
  );
}
