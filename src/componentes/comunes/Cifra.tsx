import { useVisto } from "@/hooks/useVisto";

/** Cifra que gira como un odómetro y se detiene en el valor al entrar en pantalla. */
export function Cifra({ valor, texto }: { valor: number; texto: string }) {
  const [ref, visto] = useVisto<HTMLParagraphElement>();
  const giro = Array.from({ length: 12 }, (_, i) => (valor + 9 + i) % 10); // la última es siempre `valor`
  return (
    <p ref={ref} className={`cifra ${visto ? "visto" : ""}`}>
      <span className="oculto">{valor} {texto}</span>
      <span className="ventana" aria-hidden="true"><span className="rodillo">{giro.map((n, i) => <span key={i}>{n}</span>)}</span></span>
      <span aria-hidden="true">{texto}</span>
    </p>
  );
}
