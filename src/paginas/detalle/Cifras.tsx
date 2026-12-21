import type { CSSProperties } from "react";
import { useVisto } from "@/hooks/useVisto";

/** Cada dígito gira como el odómetro de la portada y se detiene en su valor; comas, espacios y símbolos quedan quietos. */
function Cifra({ valor, texto }: { valor: string; texto: string }) {
  const [ref, visto] = useVisto<HTMLLIElement>("0px");
  let k = 0;
  return (
    <li ref={ref} className={visto ? "visto" : ""}>
      <span className="oculto">{valor} {texto}</span>
      <b aria-hidden="true">
        {[...valor].map((c, i) => {
          if (!/\d/.test(c)) return <span key={i}>{c}</span>;
          const d = Number(c);
          const giro = Array.from({ length: 12 }, (_, j) => (d + 9 + j) % 10); // el último es siempre `d`
          return (
            <span key={i} className="digito" style={{ "--k": k++ } as CSSProperties}>
              <span className="rodillo">{giro.map((n, j) => <span key={j}>{n}</span>)}</span>
            </span>
          );
        })}
      </b>
      <span aria-hidden="true">{texto}</span>
    </li>
  );
}

export function Cifras({ cifras }: { cifras: { valor: string; texto: string }[] }) {
  return <ul className="detalle-cifras">{cifras.map((c) => <Cifra key={c.texto} {...c} />)}</ul>;
}
