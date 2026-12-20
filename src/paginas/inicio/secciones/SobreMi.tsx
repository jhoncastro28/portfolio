import { Cifra, Etiqueta } from "@/componentes/comunes";

export function SobreMi() {
  return (
    <section className="seccion dos" id="sobre-mi">
      <Etiqueta>Sobre mí</Etiqueta>
      <div data-sube="17">
        <p className="grande">Soy Ingeniero de Sistemas y Computación, de Tunja. Llevo un año trabajando con aplicaciones Java del sector asegurador, sobre todo en seguridad, pruebas y modernización.</p>
        <Cifra valor={1} texto="año de experiencia" />
      </div>
    </section>
  );
}
