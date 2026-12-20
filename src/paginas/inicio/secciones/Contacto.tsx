import { BotonContacto, Titulo } from "@/componentes/comunes";
import { contacto } from "@/datos";

export function Contacto() {
  return (
    <section className="cierre" id="contacto">
      <Titulo texto="¿Tienes un equipo donde pueda aportar?" />
      <div className="botones">
        <BotonContacto logo="correo" texto="Correo" dato={contacto.correo} url={`mailto:${contacto.correo}`} />
      </div>
    </section>
  );
}
