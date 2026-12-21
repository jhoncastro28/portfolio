import type { Proyecto } from "@/datos";
import { dibujos } from "./dibujos";

interface Props { proyecto: Proyecto; prioridad?: boolean; formato?: "vertical" | "ancho" | "tarjeta" }

export function Portada({ proyecto, prioridad = false, formato = "vertical" }: Props) {
  if (proyecto.imagen) {
    // En el anillo todas cargan desde el inicio, para no decodificar imágenes mientras gira
    return <img src={proyecto.imagen} alt="" width="800" height="500" decoding="async" loading={prioridad || formato === "tarjeta" ? "eager" : "lazy"} />;
  }
  return (
    <svg viewBox={formato === "tarjeta" ? "0 50 400 400" : "0 0 400 500"} preserveAspectRatio={formato === "vertical" ? "xMidYMid slice" : "xMidYMid meet"} aria-hidden="true">
      <rect x="-1500" width="3400" height="500" fill={proyecto.color} />
      {dibujos[proyecto.portada]}
    </svg>
  );
}
