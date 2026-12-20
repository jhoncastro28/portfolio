import { Link } from "react-router";
import { Portada } from "@/componentes/portada";
import type { PropsAnillo } from "./tipos";

/** Sin movimiento: todos los proyectos a la vista, quietos. */
export function ListaProyectos({ proyectos, titulo }: PropsAnillo) {
  return (
    <>
      <header className="cab-sec">{titulo}</header>
      <div className="lista">
        {proyectos.map((p) => (
          <Link key={p.slug} to={`/proyectos/${p.slug}`}>
            <span className="lista-foto" data-media><Portada proyecto={p} /></span>
            <span className="lista-pie"><b>{p.nombre}</b><span>{p.categoria}</span></span>
          </Link>
        ))}
      </div>
    </>
  );
}
