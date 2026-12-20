import { Cifra, Etiqueta } from "@/componentes/comunes";

export function SobreMi() {
  return (
    <section className="seccion dos" id="sobre-mi">
      <Etiqueta>Sobre mí</Etiqueta>
      <div data-sube="17">
        <p className="grande">Soy Ingeniero de Sistemas y Computación, con perfil de Forward Deployed Engineer. Me gusta estar cerca de quien usa el software, entender qué necesita y construir la solución completa, desde la base de datos hasta la interacción con el usuario, segura y bien probada.</p>
        <p className="apoyo">Hoy trabajo principalmente con Java en una importante empresa del sector asegurador: desarrollo servicios backend, corrijo vulnerabilidades, modernizo aplicaciones y automatizo pruebas y despliegues en la nube. También he hecho proyectos de inteligencia artificial, simulación y apps móviles.</p>
        <Cifra valor={1} texto="año de experiencia" />
      </div>
    </section>
  );
}
