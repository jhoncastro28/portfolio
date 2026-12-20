import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { sinPegar } from "./sinPegar";

const esCargaNueva = () => (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "navigate";

/** Lleva la página hasta `el` sin pasarse del final de su telón, donde el siguiente ya lo estaría tapando. */
const irA = (el: Element, opciones?: ScrollIntoViewOptions) => sinPegar(() => {
  el.scrollIntoView(opciones);
  const falta = innerHeight - (el.closest(".telon")?.getBoundingClientRect().bottom ?? innerHeight);
  if (falta > 0) scrollBy(0, -falta);
});

/**
 * Cada .telon se desliza completo, se queda quieto al llegar a su final y el siguiente lo tapa.
 * Aquí se mide su alto y se corrigen los saltos del menú y del teclado hacia telones ya tapados.
 */
export function useTelones() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();
  const primera = useRef(true);

  useEffect(() => {
    const telones = [...document.querySelectorAll<HTMLElement>(".telon")];
    if (!telones.length) return;
    const corte = new AbortController();
    const { signal } = corte;

    const tamano = new ResizeObserver((es) => es.forEach(({ target }) => {
      const t = target as HTMLElement;
      t.style.setProperty("--alto", `${t.offsetHeight}px`);
    }));
    telones.forEach((t) => tamano.observe(t));

    const tapar = () => {
      const tapados = telones.map((_, i) => i + 1 < telones.length && telones[i + 1].getBoundingClientRect().top <= 0);
      telones.forEach((t, i) => t.classList.toggle("tapado", tapados[i]));
    };
    addEventListener("scroll", tapar, { passive: true, signal });
    addEventListener("resize", tapar, { signal });

    document.addEventListener("focusin", (e) => {
      const el = e.target as HTMLElement;
      const telon = el.closest<HTMLElement>(".telon");
      if (!telon || !el.matches(":focus-visible")) return;
      const pegado = telon.getBoundingClientRect().top;
      const natural = sinPegar(() => telon.getBoundingClientRect().top);
      if (Math.abs(natural - pegado) > 1) irA(el, { block: "center" });
    }, { signal });

    return () => { corte.abort(); tamano.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const inicial = primera.current;
    primera.current = false;
    // Con atrás, adelante o al recargar se respeta la posición guardada
    if (!hash || (tipo === "POP" && !(inicial && esCargaNueva()))) return;
    const destino = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (destino) irA(destino);
  }, [hash, key, tipo]);
}
