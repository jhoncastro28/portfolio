import { useRef, type MouseEvent, type PointerEvent } from "react";
import { useNavigate } from "react-router";

/** El anillo sigue girando: la tarjeta puede moverse antes de soltar, así que se abre la que se pulsó. */
export function usePulsacion() {
  const pulsada = useRef<{ x: number; y: number; t: number; slug: string } | null>(null);
  const abierta = useRef(false);
  const navegar = useNavigate();

  const pulsar = (ev: PointerEvent, slug: string) => {
    abierta.current = false;
    pulsada.current = ev.button === 0 && !(ev.ctrlKey || ev.metaKey || ev.shiftKey) ? { x: ev.clientX, y: ev.clientY, t: ev.timeStamp, slug } : null;
  };
  const soltar = (ev: PointerEvent) => {
    const a = pulsada.current;
    pulsada.current = null;
    if (!a || Math.hypot(ev.clientX - a.x, ev.clientY - a.y) >= 12 || ev.timeStamp - a.t >= 800) return;
    abierta.current = true;
    navegar(`/proyectos/${a.slug}`);
  };
  const clic = (ev: MouseEvent) => { if (abierta.current) ev.preventDefault(); };
  const cancelar = () => { pulsada.current = null; };

  return { pulsar, soltar, cancelar, clic };
}
