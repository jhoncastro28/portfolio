import { Etiqueta, Titulo } from "@/componentes/comunes";
import { idiomas } from "@/datos";

export function Formacion() {
  return (
    <section className="seccion dos" id="formacion">
      <Etiqueta>Formación académica profesional</Etiqueta>
      <div>
        <div className="cargo"><Titulo texto="Ingeniería de Sistemas y Computación" /></div>
        <div className="estudio" data-sube="17"><p>Universidad Pedagógica y Tecnológica de Colombia</p><p>2021 – 2026</p></div>
        <ul className="logros"><li data-sube="17"><h3>Idiomas</h3><p>{idiomas.join(" · ")}</p></li></ul>
      </div>
    </section>
  );
}
