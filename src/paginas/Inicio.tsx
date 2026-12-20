import { useEffect } from "react";
import { Anillo } from "../componentes/Anillo";
import { BotonContacto } from "../componentes/BotonContacto";
import { HojaDeVida } from "../componentes/HojaDeVida";
import { Redes } from "../componentes/Redes";
import { Tejido } from "../componentes/Tejido";
import { Cifra, Etiqueta, Titulo } from "../componentes/util";
import { carpetaCertificados, certificaciones, contacto, experiencia, habilidades, idiomas, proyectos } from "../datos";

const num = (i: number) => `/0${i + 1}`;

/** Con el teclado se puede volver al hero mientras la cortina lo tapa: se sube para que el foco se vea. */
const alHero = (e: React.FocusEvent) => { if (e.target.matches(":focus-visible")) scrollTo(0, 0); };

export function Inicio() {
  useEffect(() => { document.title = "Jhon Castro"; }, []);
  return (
    <>
      <section className="hero" onFocus={alHero}>
        <Tejido />
        <div className="hero-texto">
          <Redes />
          <HojaDeVida />
        </div>
        <Titulo nivel="h1" texto="Jhon Castro" margen="0px"><i /></Titulo>
      </section>

      {/* Sube y tapa el hero, que se queda quieto detrás */}
      <div className="cortina">
      <section className="seccion dos" id="sobre-mi">
        <Etiqueta>Sobre mí</Etiqueta>
        <div data-sube="17">
          <p className="grande">Soy Ingeniero de Sistemas y Computación, de Tunja. Llevo un año trabajando con aplicaciones Java del sector asegurador, sobre todo en seguridad, pruebas y modernización.</p>
          <Cifra valor={1} texto="año de experiencia" />
        </div>
      </section>

      <section id="proyectos" aria-label="Proyectos">
        <Anillo proyectos={proyectos} titulo={<Etiqueta>Proyectos</Etiqueta>} />
      </section>

      <section className="seccion" id="habilidades">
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

      <section className="seccion dos" id="experiencia">
        <Etiqueta>Experiencia</Etiqueta>
        <div>
          <div className="cargo"><Titulo texto="Seguros SURA" /><p>Practicante de Tecnología<br />Enero de 2026 – Actualidad</p></div>
          <ul className="logros">{experiencia.map((x) => <li key={x.titulo} data-sube="17"><h3>{x.titulo}</h3><p>{x.texto}</p></li>)}</ul>
        </div>
      </section>

      <section className="seccion dos" id="formacion">
        <Etiqueta>Formación académica profesional</Etiqueta>
        <div>
          <div className="cargo"><Titulo texto="Ingeniería de Sistemas y Computación" /></div>
          <div className="estudio" data-sube="17"><p>Universidad Pedagógica y Tecnológica de Colombia</p><p>2021 – 2026</p></div>
          <ul className="logros"><li data-sube="17"><h3>Idiomas</h3><p>{idiomas.join(" · ")}</p></li></ul>
        </div>
      </section>

      <section className="seccion dos" id="certificaciones">
        <Etiqueta>Certificaciones</Etiqueta>
        <div>
          <ul className="certificados">
            {certificaciones.map((c) => <li key={c.nombre} data-sube="17"><h3>{c.nombre}</h3><span>{c.entidad}</span><span>{c.fecha}</span></li>)}
          </ul>
          <a className="sub-linea" href={carpetaCertificados}>Ver certificados en Drive ↗</a>
        </div>
      </section>

      <section className="cierre" id="contacto">
        <Titulo texto="¿Tienes un equipo donde pueda aportar?" />
        <div className="botones">
          <BotonContacto logo="correo" texto="Correo" dato={contacto.correo} url={`mailto:${contacto.correo}`} />
        </div>
      </section>
      </div>
    </>
  );
}
