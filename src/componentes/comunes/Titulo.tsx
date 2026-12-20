import { Fragment, type ReactNode } from "react";
import { useVisto } from "@/hooks/useVisto";

/** Título cuyas letras suben una tras otra. El lector de pantalla recibe el texto completo. */
export function Titulo({ texto, nivel: H = "h2", margen, children }: { texto: string; nivel?: "h1" | "h2"; margen?: string; children?: ReactNode }) {
  const [ref, visto] = useVisto<HTMLHeadingElement>(margen);
  let n = 0;
  return (
    <H ref={ref} className={`titulo ${visto ? "visto" : ""}`}>
      <span className="oculto">{texto}</span>
      <span className="palabras" aria-hidden="true">
        {texto.split(" ").map((p, i) => (
          <Fragment key={i}>{i > 0 && " "}<span className="palabra">{[...p].map((l, j) => <span key={j} style={{ "--i": n++ } as React.CSSProperties}>{l}</span>)}</span></Fragment>
        ))}
        {children}
      </span>
    </H>
  );
}
