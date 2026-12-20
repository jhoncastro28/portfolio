import { Etiqueta } from "@/componentes/comunes";
import { carpetaCertificados, certificaciones } from "@/datos";

export function Certificaciones() {
  return (
    <section className="seccion dos" id="certificaciones">
      <Etiqueta>Certificaciones</Etiqueta>
      <div>
        <ul className="certificados">
          {certificaciones.map((c) => <li key={c.nombre} data-sube="17"><h3>{c.nombre}</h3><span>{c.entidad}</span><span>{c.fecha}</span></li>)}
        </ul>
        <a className="sub-linea" href={carpetaCertificados}>Ver certificados en Drive ↗</a>
      </div>
    </section>
  );
}
