import { Anillo } from "@/componentes/anillo";
import { Etiqueta } from "@/componentes/comunes";
import { proyectos } from "@/datos";

export function Proyectos() {
  return (
    <section className="telon" id="proyectos" aria-label="Proyectos">
      <Anillo proyectos={proyectos} titulo={
        <>
          <Etiqueta>Proyectos</Etiqueta>
          <p className="pista">Clic para verlo completo</p>
        </>
      } />
    </section>
  );
}
