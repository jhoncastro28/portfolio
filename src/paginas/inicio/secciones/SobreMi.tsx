import { Cifra, Etiqueta } from "@/componentes/comunes";

export function SobreMi() {
  return (
    <section className="seccion dos" id="sobre-mi">
      <Etiqueta>Sobre mí</Etiqueta>
      <div data-sube="17">
        <p className="grande">Soy Ingeniero de Sistemas y Computación. Me gusta construir aplicaciones completas, desde la base de datos hasta la interacción con el usuario, y dejarlas seguras y bien probadas.</p>
        <p className="apoyo">Hoy trabajo con Java en el sector asegurador, en seguridad, pruebas y modernización. También he hecho proyectos de inteligencia artificial, simulación y apps móviles.</p>
        <Cifra valor={1} texto="año de experiencia" />
      </div>
    </section>
  );
}
