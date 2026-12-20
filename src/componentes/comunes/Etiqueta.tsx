import type { ReactNode } from "react";

/** Rótulo de sección con su punto verde. */
export function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="etiqueta"><i aria-hidden="true" />{children}</p>;
}
