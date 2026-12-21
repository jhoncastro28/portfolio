import { Anillo } from "@/componentes/anillo";
import { Etiqueta } from "@/componentes/comunes";
import { proyectos } from "@/datos";

export function Proyectos() {
  return (
    <section className="telon" id="proyectos" aria-label="Proyectos">
      <Anillo proyectos={proyectos} titulo={
        <>
          <Etiqueta>Proyectos</Etiqueta>
          {/* Hay quien no se da cuenta de que cada tarjeta abre el proyecto */}
          <p className="pista">Clic para verlo completo</p>
        </>
      } />
    </section>
  );
}
