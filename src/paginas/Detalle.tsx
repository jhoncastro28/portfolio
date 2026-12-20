import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { Portada } from "../componentes/Portada";
import { Flecha, Titulo } from "../componentes/util";
import { proyectos } from "../datos";

export function Detalle() {
  const { slug } = useParams();
  const i = proyectos.findIndex((p) => p.slug === slug);
  const p = i < 0 ? undefined : proyectos[i];
  useEffect(() => { if (p) document.title = `${p.nombre} | Jhon Castro`; }, [p]);
  if (!p) return <NoEncontrado />;
  const siguiente = proyectos[(i + 1) % proyectos.length];
  return (
    <article className="detalle">
      <header><Titulo nivel="h1" texto={p.nombre} margen="0px" /><p>{p.categoria}<br />{p.anio}</p></header>
      <div className="detalle-foto" data-media><Portada proyecto={p} prioridad formato="ancho" /></div>
      <div className="detalle-datos">
        <div>
          <h2>Qué es</h2><p>{p.resumen}</p>{p.nota && <p>{p.nota}</p>}
          <h2>Qué hice</h2><p>{p.aporte}</p>
        </div>
        <dl>
          <dt>Rol</dt><dd>{p.rol}</dd>
          <dt>Tecnologías</dt><dd>{p.stack.join(" · ")}</dd>
          <dt>Enlaces</dt>{p.enlaces.map((e) => <dd key={e.url}><a className="sub-linea" href={e.url}>{e.texto} ↗</a></dd>)}
        </dl>
      </div>
      <Link className="siguiente" to={`/proyectos/${siguiente.slug}`}>
        <span className="siguiente-rot"><Flecha />Siguiente proyecto</span><b>{siguiente.nombre}</b><span className="siguiente-foto"><Portada proyecto={siguiente} /></span>
      </Link>
    </article>
  );
}

export function NoEncontrado() {
  useEffect(() => { document.title = "No encontrado | Jhon Castro"; }, []);
  return <section className="detalle vacio"><h1>Esta página no existe</h1><p><Link className="sub-linea" to="/">Volver al inicio</Link></p></section>;
}
