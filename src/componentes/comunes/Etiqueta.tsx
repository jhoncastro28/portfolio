import type { ReactNode } from "react";

export function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="etiqueta"><i aria-hidden="true" />{children}</p>;
}
