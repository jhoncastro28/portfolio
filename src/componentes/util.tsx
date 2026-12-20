import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export function useMedia(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const m = matchMedia(consulta);
      m.addEventListener("change", avisar);
      return () => m.removeEventListener("change", avisar);
    },
    () => matchMedia(consulta).matches,
  );
}

/**
 * Se activa cuando el elemento ya se ve bien (pasa el `margen` inferior) y se reinicia
 * al salir del todo de la pantalla, para que la animación se repita en cada visita.
 */
function useVisto<T extends Element>(margen = "-18%") {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const entra = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisto(true); }, { threshold: 0.6, rootMargin: `0px 0px ${margen} 0px` });
    const sale = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setVisto(false); });
    entra.observe(ref.current!);
    sale.observe(ref.current!);
    return () => { entra.disconnect(); sale.disconnect(); };
  }, [margen]);
  return [ref, visto] as const;
}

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

/** Recuadro con flecha que se intercambia en diagonal al señalar el enlace que lo contiene. */
export function Flecha() {
  return <span className="ar" aria-hidden="true"><span className="sale">↗</span><span className="entra">↗</span></span>;
}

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

export function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="etiqueta"><i aria-hidden="true" />{children}</p>;
}
