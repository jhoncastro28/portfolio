import { useEffect, useRef } from "react";
import { medidas, type Captura } from "@/datos";

interface Props { capturas: Captura[]; indice: number | null; cambiar: (i: number | null) => void; nombre: string }

/** Captura a pantalla completa, con flechas del teclado para pasar entre ellas y Esc para cerrar. */
export function Visor({ capturas, indice, cambiar, nombre }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const total = capturas.length;

  useEffect(() => {
    const d = ref.current!;
    if (indice !== null && !d.open) d.showModal();
    if (indice === null && d.open) d.close();
  }, [indice]);

  const mover = (paso: number) => { if (indice !== null) cambiar((indice + paso + total) % total); };
  const c = indice === null ? null : capturas[indice];
  const [ancho, alto] = c ? medidas[c.src] ?? [1600, 1000] : [0, 0];

  return (
    <dialog
      ref={ref}
      className="visor"
      aria-label={c ? `${c.titulo}, captura ${indice! + 1} de ${total}` : "Captura"}
      onClose={() => cambiar(null)}
      onClick={(e) => { if (e.target === e.currentTarget) cambiar(null); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") mover(1);
        if (e.key === "ArrowLeft") mover(-1);
      }}
    >
      {c && <>
        <div className="visor-barra">
          <span className="num">{String(indice! + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <button type="button" className="visor-cerrar" onClick={() => cambiar(null)} aria-label="Cerrar">Cerrar ✕</button>
        </div>
        <figure>
          <img key={c.src} src={c.src} width={ancho} height={alto} alt={c.alt ?? `${nombre}: ${c.titulo}`} />
          <figcaption><b>{c.titulo}</b><span>{c.texto}</span></figcaption>
        </figure>
        <button type="button" className="visor-paso visor-antes" onClick={() => mover(-1)} aria-label="Captura anterior">←</button>
        <button type="button" className="visor-paso visor-despues" onClick={() => mover(1)} aria-label="Captura siguiente">→</button>
      </>}
    </dialog>
  );
}
