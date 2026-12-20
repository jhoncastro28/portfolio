import { useEffect } from "react";

const FILAS = ".fila, .logros li, .certificados li";
const MARGEN = 10;

/** En pantallas táctiles, tocar una fila la llena de color como al pasar el mouse. */
export function useToque() {
  useEffect(() => {
    let inicio: { id: number; x: number; y: number } | null = null;

    const bajar = (e: PointerEvent) => {
      inicio = e.pointerType === "mouse" || !e.isPrimary ? null : { id: e.pointerId, x: e.clientX, y: e.clientY };
    };
    const cancelar = () => { inicio = null; };
    const soltar = (e: PointerEvent) => {
      const previo = inicio;
      inicio = null;
      if (!previo || previo.id !== e.pointerId) return;
      if (Math.hypot(e.clientX - previo.x, e.clientY - previo.y) > MARGEN) return;

      const fila = e.target instanceof Element ? e.target.closest(FILAS) : null;
      const estaba = fila?.classList.contains("tocado");
      document.querySelectorAll(".tocado").forEach((el) => el.classList.remove("tocado"));
      if (fila && !estaba) fila.classList.add("tocado");
    };

    document.addEventListener("pointerdown", bajar);
    document.addEventListener("pointerup", soltar);
    document.addEventListener("pointercancel", cancelar);
    return () => {
      document.removeEventListener("pointerdown", bajar);
      document.removeEventListener("pointerup", soltar);
      document.removeEventListener("pointercancel", cancelar);
    };
  }, []);
}
