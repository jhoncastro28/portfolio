import { useEffect, useRef, useState } from "react";

/**
 * Se activa cuando el elemento ya se ve bien (pasa el `margen` inferior) y se reinicia
 * al salir del todo de la pantalla, para que la animación se repita en cada visita.
 */
export function useVisto<T extends Element>(margen = "-18%") {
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
