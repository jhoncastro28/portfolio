import { useEffect, useRef, useState } from "react";
import { desbloquear, listo, preferencia } from "./sonido";

/** Estado del sonido del anillo y el botón que lo enciende o apaga. */
export function useSonido() {
  const boton = useRef<HTMLButtonElement>(null);
  const [suena, setSuena] = useState(() => !preferencia.silenciado && listo());

  useEffect(() => {
    const corte = new AbortController();
    const { signal } = corte;
    // El navegador solo permite sonido después de un gesto
    const gesto = (ev: Event) => {
      if (listo() || preferencia.silenciado || boton.current?.contains(ev.target as Node)) return;
      desbloquear().then((ok) => { if (!signal.aborted) setSuena(ok && !preferencia.silenciado); }, () => {});
    };
    for (const tipo of ["pointerdown", "keydown", "touchstart", "touchend"]) addEventListener(tipo, gesto, { capture: true, passive: true, signal });
    return () => corte.abort();
  }, []);

  const alternar = async () => {
    preferencia.silenciado = suena;
    setSuena(!suena && (await desbloquear().catch(() => false)));
  };

  return { boton, suena, alternar };
}
