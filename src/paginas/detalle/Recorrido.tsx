import { useState } from "react";
import { medidas, type Tramo } from "@/datos";
import { Visor } from "./Visor";

const dos = (n: number) => String(n).padStart(2, "0");

/** Las capturas del proyecto, por tramos. Al tocar una se abre en grande. */
export function Recorrido({ tramos, nombre }: { tramos: Tramo[]; nombre: string }) {
  const todas = tramos.flatMap((t) => t.capturas);
  const [abierta, setAbierta] = useState<number | null>(null);
  // Número de la primera captura de cada tramo, para contarlas seguidas
  const inicios = tramos.map((_, k) => tramos.slice(0, k).reduce((suma, t) => suma + t.capturas.length, 0));

  return (
    <>
      {tramos.map((t, k) => (
        <div key={t.titulo} className={`tramo tramo-${t.formato}`}>
          <div className="tramo-cab" data-sube="17">
            <h3>{t.titulo}</h3>
            {t.intro && <p>{t.intro}</p>}
            {t.capturas.length > 1 && <span className="deslizar" aria-hidden="true">{t.capturas.length} capturas · desliza <span>→</span></span>}
          </div>
          <div className="capturas">
            {t.capturas.map((c, j) => {
              const indice = inicios[k] + j;
              const [ancho, alto] = medidas[c.src] ?? [1600, 1000];
              return (
                <figure key={c.src} className="captura">
                  <button type="button" className="captura-marco" onClick={() => setAbierta(indice)} aria-label={`Ampliar captura: ${c.titulo}`}>
                    <img src={c.src} width={ancho} height={alto} alt={c.alt ?? `${nombre}: ${c.titulo}`} loading="lazy" decoding="async" />
                    <span className="ampliar" aria-hidden="true"><span>Ampliar </span>↗</span>
                  </button>
                  <figcaption>
                    <span className="num">{dos(indice + 1)}</span>
                    <b>{c.titulo}</b>
                    <span>{c.texto}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ))}
      <Visor capturas={todas} indice={abierta} cambiar={setAbierta} nombre={nombre} />
    </>
  );
}
