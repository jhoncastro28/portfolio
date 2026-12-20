import { useMedia } from "@/hooks/useMedia";
import { Anillo3D } from "./Anillo3D";
import { ListaProyectos } from "./ListaProyectos";
import type { PropsAnillo } from "./tipos";

/** Proyectos en un anillo 3D, o en una lista quieta si la persona pidió menos movimiento. */
export function Anillo(props: PropsAnillo) {
  return useMedia("(prefers-reduced-motion: reduce)") ? <ListaProyectos {...props} /> : <Anillo3D {...props} />;
}
