import { useSyncExternalStore } from "react";

/** Dice si se cumple una media query y avisa cuando cambia. */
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
