import { Etiqueta, Titulo } from "@/componentes/comunes";
import { habilidades } from "@/datos";

const num = (i: number) => `/0${i + 1}`;

export function Habilidades() {
  return (
    <section className="seccion telon oscuro" id="habilidades">
      <Etiqueta>Habilidades</Etiqueta>
      <Titulo texto="Lo que sé hacer" />
      <div className="filas">
        {habilidades.map((h, i) => (
          <div key={h.titulo} className="fila" data-sube="17">
            <span className="num">{num(i)}</span>
            <h3>{h.titulo}</h3>
            <div><p>{h.texto}</p><p className="tags">{h.etiquetas.join(" · ")}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
