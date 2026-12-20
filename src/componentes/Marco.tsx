import { useEffect, useState } from "react";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router";
import { useMovimiento } from "../animaciones";
import { contacto } from "../datos";
import { Redes } from "./Redes";

const enlaces = [
  ["Proyectos", "/#proyectos"],
  ["Habilidades", "/#habilidades"],
  ["Experiencia", "/#experiencia"],
  ["Certificaciones", "/#certificaciones"],
  ["Contacto", "/#contacto"],
];
const indice = (i: number) => `0${i + 1}`;

/** Enlace de la barra. La capa repite el contenido y lo cubre al pasar el cursor. */
function EnlaceMenu({ texto, a, i }: { texto: string; a: string; i: number }) {
  const contenido = <><span className="ix">{indice(i)} /</span><span>{texto}</span><span>↗</span></>;
  return (
    <Link className="nl" to={a} aria-label={texto}>
      <span className="nl-base" aria-hidden="true">{contenido}</span>
      <span className="wipe" aria-hidden="true"><span>{contenido}</span></span>
    </Link>
  );
}

export function Marco() {
  const { pathname } = useLocation();
  const inicio = pathname === "/";
  const [abierto, setAbierto] = useState(false);
  const [compacta, setCompacta] = useState(false);
  useMovimiento(pathname);

  // La barra se compacta cuando la cortina clara llega a ella; en las demás páginas, al empezar a bajar
  useEffect(() => {
    const mover = () => setCompacta(scrollY > (inicio ? innerHeight - 78 : 60));
    mover();
    addEventListener("scroll", mover, { passive: true });
    addEventListener("resize", mover);
    return () => {
      removeEventListener("scroll", mover);
      removeEventListener("resize", mover);
    };
  }, [inicio]);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.documentElement.classList.add("menu-abierto");
    addEventListener("keydown", tecla);
    return () => {
      document.documentElement.classList.remove("menu-abierto");
      removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className={`cabecera ${inicio ? "sobre-hero" : ""} ${compacta ? "compacta" : ""} ${abierto ? "abierta" : ""}`}>
        <Link to="/" className="logo" aria-label="Jhon Castro, inicio" onClick={cerrar}>JC<i>.</i></Link>
        <nav id="menu" className="links-desk" aria-label="Principal">
          {enlaces.map(([t, a], i) => <EnlaceMenu key={a} texto={t} a={a} i={i} />)}
        </nav>
        <button type="button" className="burger" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} aria-controls="panel" onClick={() => setAbierto(!abierto)}>
          <span /><span />
        </button>
      </header>
      <div id="panel" className={`panel ${abierto ? "visible" : ""}`} inert={!abierto}>
        <p className="panel-frase">Ingeniero de Sistemas y Computación, de Tunja.</p>
        <nav className="panel-enlaces" aria-label="Menú">
          {enlaces.map(([t, a], i) => <Link key={a} to={a} onClick={cerrar} style={{ "--i": i } as React.CSSProperties}><i aria-hidden="true">{indice(i)}</i><span>{t}</span></Link>)}
        </nav>
        <Redes />
        <a className="sub-linea panel-correo" href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
      </div>
      <main id="contenido" key={pathname} className="pagina" inert={abierto}><Outlet /></main>
      <footer className="pie" inert={abierto}>
        <span>© {new Date().getFullYear()} Jhon Castro</span>
      </footer>
      <ScrollRestoration />
    </>
  );
}
