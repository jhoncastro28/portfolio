import type { CSSProperties } from "react";
import { medidas, type Proyecto } from "@/datos";

/** Franja del color del proyecto con una captura de pantalla o hasta tres de teléfono. */
export function Vitrina({ proyecto: p }: { proyecto: Proyecto }) {
  const fotos = p.vitrina ?? [];
  const movil = fotos.length > 1;
  return (
    <div className={`vitrina ${movil ? "vitrina-movil" : "vitrina-pantalla"}`} style={{ "--color": p.color } as CSSProperties}>
      {fotos.map((src, i) => {
        const [ancho, alto] = medidas[src] ?? [1600, 1000];
        return <img key={src} src={src} width={ancho} height={alto} alt={i === 0 ? `${p.nombre} en funcionamiento` : ""} fetchPriority={i === 0 ? "high" : "auto"} style={{ "--i": i } as CSSProperties} />;
      })}
    </div>
  );
}
