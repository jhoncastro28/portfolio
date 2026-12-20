import { useEffect, useRef } from "react";
import { historial } from "../datos";

const TONOS = ["#1c1c1c", "#2b2b2b", "#3a3a3a", "#121212", "#242424"];

/** Tejido del hero: cada franja es un proyecto en un mes y su ancho son los commits. */
export function Tejido() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const pintar = () => {
      const r = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      const x = c.getContext("2d");
      if (!x || !w) return;
      c.width = w * r;
      c.height = h * r;
      x.scale(r, r);
      const total = historial.reduce((a, b) => a + b, 0), sep = 2;
      const unidad = (w - historial.filter((n) => !n).length * sep) / total;
      let p = 0;
      historial.forEach((n, i) => {
        const a = n ? n * unidad : sep;
        x.fillStyle = n ? TONOS[i % TONOS.length] : "#6f6f6f";
        x.fillRect(p, 0, a + 1, h);
        p += a;
      });
      x.fillStyle = "rgba(0,0,0,.3)";
      for (let j = 0; j < h; j += 4) for (let i = ((j / 4) % 2) * 4; i < w; i += 8) x.fillRect(i, j, 4, 4);
    };
    const o = new ResizeObserver(pintar);
    o.observe(c);
    return () => o.disconnect();
  }, []);
  return <canvas ref={ref} className="tejido" aria-hidden="true" />;
}
