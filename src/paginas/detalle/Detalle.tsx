import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { Etiqueta, Flecha, Titulo } from "@/componentes/comunes";
import { Portada } from "@/componentes/portada";
import { proyectos } from "@/datos";
import { NoEncontrado } from "@/paginas/no-encontrado";
import { Cifras } from "./Cifras";
import { Recorrido } from "./Recorrido";
import { Vitrina } from "./Vitrina";

const num = (i: number) => `/${String(i + 1).padStart(2, "0")}`;
/** "github.com/usuario/repo" sin el protocolo, para mostrarlo junto al enlace. */
const ruta = (url: string) => url.replace(/^https?:\/\//, "");

export function Detalle() {
  const { slug } = useParams();
  const i = proyectos.findIndex((p) => p.slug === slug);
  const p = i < 0 ? undefined : proyectos[i];
  useEffect(() => { if (p) document.title = `${p.nombre} | Jhon Castro`; }, [p]);
  if (!p) return <NoEncontrado />;
  const siguiente = proyectos[(i + 1) % proyectos.length];

  // Cada parte es un telón; se alternan claro y oscuro aunque falte alguna
  const partes: { id: string; contenido: ReactNode }[] = [];
  if (p.pasos) partes.push({
    id: "como-funciona", contenido: <>
      <Etiqueta>Cómo funciona</Etiqueta>
      <Titulo texto="Paso a paso" />
      <ol className="filas">
        {p.pasos.map((paso, j) => (
          <li key={paso.titulo} className="fila" data-sube="17">
            <span className="num">{num(j)}</span><h3>{paso.titulo}</h3><p>{paso.texto}</p>
          </li>
        ))}
      </ol>
    </>,
  });
  if (p.recorrido) partes.push({
    id: "recorrido", contenido: <>
      <Etiqueta>En capturas</Etiqueta>
      <Titulo texto="Recorrido" />
      <Recorrido tramos={p.recorrido} nombre={p.nombre} />
    </>,
  });
  if (p.tecnica) partes.push({
    id: "por-dentro", contenido: <>
      <Etiqueta>Por dentro</Etiqueta>
      <Titulo texto="Cómo está hecho" />
      <ul className="tecnica">
        {p.tecnica.map((t) => <li key={t.titulo} data-sube="17"><h3>{t.titulo}</h3><p>{t.texto}</p></li>)}
      </ul>
    </>,
  });
  partes.push({
    id: "codigo", contenido: <>
      <Etiqueta>Código</Etiqueta>
      <Titulo texto={p.demo ? "Pruébalo" : p.enlaces.length > 1 ? "Los repositorios" : "El repositorio"} />
      <p className="apoyo codigo-intro">{p.demo ? "Está publicado para usarlo desde el navegador. " : ""}El código está tal como quedó en GitHub, con su README para correrlo en local.</p>
      <ul className="repos">
        {p.demo && (
          <li>
            <a href={p.demo} target="_blank" rel="noreferrer">
              <b>Probar en vivo</b><span className="repo-detalle">La app publicada, lista para usar</span><span className="repo-ruta">{ruta(p.demo)}</span><Flecha />
            </a>
          </li>
        )}
        {p.enlaces.map((e) => (
          <li key={e.url}>
            <a href={e.url} target="_blank" rel="noreferrer">
              <b>{e.texto}</b><span className="repo-detalle">{e.detalle}</span><span className="repo-ruta">{ruta(e.url)}</span><Flecha />
            </a>
          </li>
        ))}
      </ul>
    </>,
  });

  return (
    <article className="detalle">
      <div className="telon detalle-inicio">
        <header><Titulo nivel="h1" texto={p.nombre} margen="0px" /><p className="detalle-meta">
          <span><span className="ix">Tipo /</span>{p.categoria}</span>
          <span><span className="ix">Año /</span>{p.anio}</span>
        </p></header>
        {p.vitrina
          ? <Vitrina proyecto={p} />
          : <div className="detalle-foto" data-media><Portada proyecto={p} prioridad formato="ancho" /></div>}
        <div className="detalle-datos">
          <div>
            <h2>Qué es</h2><p>{p.resumen}</p>{p.nota && <p>{p.nota}</p>}
            {p.credito && <p className="credito">{p.credito.antes}<a className="sub-linea" href={p.credito.url} target="_blank" rel="noreferrer">{p.credito.enlace} ↗</a></p>}
            <h2>Qué hice</h2><p>{p.aporte}</p>
          </div>
          <dl>
            <dt>Rol</dt><dd>{p.rol}</dd>
            <dt>Tecnologías</dt><dd>{p.stack.join(" · ")}</dd>
            {p.demo && <><dt>En vivo</dt><dd><a className="sub-linea" href={p.demo} target="_blank" rel="noreferrer">Probar en vivo ↗</a></dd></>}
            <dt>Código</dt>{p.enlaces.map((e) => <dd key={e.url}><a className="sub-linea" href={e.url} target="_blank" rel="noreferrer">{e.texto} ↗</a></dd>)}
          </dl>
        </div>
        {p.cifras && <Cifras cifras={p.cifras} />}
      </div>
      {partes.map((parte, j) => (
        <section key={parte.id} id={parte.id} className={`seccion telon${j % 2 === 0 ? " oscuro" : ""}${j === partes.length - 1 ? " final" : ""}`}>{parte.contenido}</section>
      ))}
      <Link className="siguiente" to={`/proyectos/${siguiente.slug}`}>
        <span className="siguiente-rot"><Flecha />Siguiente proyecto</span><b>{siguiente.nombre}</b><span className="siguiente-foto"><Portada proyecto={siguiente} /></span>
      </Link>
    </article>
  );
}
