import { Cifra, Etiqueta, Titulo } from "@/componentes/comunes";
import { experiencia } from "@/datos";

export function Experiencia() {
  return (
    <section className="seccion dos telon oscuro" id="experiencia">
      <Etiqueta>Experiencia</Etiqueta>
      <div>
        <div className="cargo"><Titulo texto="Seguros SURA" /><p>Practicante de Tecnología<br />Enero de 2026 – Actualidad</p></div>
        <Cifra valor={1} texto="año de experiencia" />
        <ul className="logros">{experiencia.map((x) => <li key={x.titulo} data-sube="17"><h3>{x.titulo}</h3><p>{x.texto}</p></li>)}</ul>
      </div>
    </section>
  );
}
