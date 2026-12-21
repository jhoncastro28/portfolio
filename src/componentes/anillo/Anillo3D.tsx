import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Portada } from "@/componentes/portada";
import { AJUSTES, LINEAS } from "./ajustes";
import { BotonSonido } from "./BotonSonido";
import { iniciarMotor } from "./motor";
import type { PropsAnillo } from "./tipos";
import { usePulsacion } from "./usePulsacion";

export function Anillo3D({ proyectos, titulo }: PropsAnillo) {
  const escena = useRef<HTMLDivElement>(null);
  const { pulsar, soltar, cancelar, clic } = usePulsacion();
  const tarjetas = Array.from({ length: AJUSTES.vueltas }, () => proyectos).flat();

  useEffect(() => iniciarMotor(escena.current!, proyectos), [proyectos]);

  return (
    <div className="escena" ref={escena}>
      <div className="estante" onPointerUp={soltar} onPointerCancel={cancelar}>
        <header className="cab-fija">{titulo}</header>
        {/* Las tarjetas van en su propia capa: así Safari no las pone delante de los textos al ordenarlas en 3D */}
        <div className="cartas">
          {tarjetas.map((p, i) => {
            const copia = i >= proyectos.length; // las repetidas no se anuncian ni reciben foco
            return (
              <Link key={i} className="carta" to={`/proyectos/${p.slug}`} draggable={false} aria-label={`${p.nombre}, ${p.categoria}`}
                aria-hidden={copia || undefined} tabIndex={copia ? -1 : undefined} onPointerDown={(ev) => pulsar(ev, p.slug)} onClick={clic}>
                <Portada proyecto={p} formato="tarjeta" prioridad={i < 3} />
              </Link>
            );
          })}
          <div className="desenfoque" aria-hidden="true" />
        </div>
        <div className="dial" aria-hidden="true">
          {Array.from({ length: LINEAS }, (_, k) => <i key={k} />)}
          <p><b /><small /></p>
        </div>
        <BotonSonido />
      </div>
    </div>
  );
}
