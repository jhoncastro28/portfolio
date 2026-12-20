import { useEffect, useState } from "react";
import { Link } from "react-router";
import { enlaces, indice } from "./enlaces";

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

interface Props { inicio: boolean; abierto: boolean; setAbierto: (abierto: boolean) => void }

export function Cabecera({ inicio, abierto, setAbierto }: Props) {
  const [compacta, setCompacta] = useState(false);
  const [oscura, setOscura] = useState(false);
  const [menuClaro, setMenuClaro] = useState(false);

  // La barra se compacta cuando la cortina clara llega a ella; en las demás páginas, al empezar a bajar
  useEffect(() => {
    const mover = () => {
      setCompacta(scrollY > (inicio ? innerHeight - 78 : 60));
      // Toma el color del telón que tiene debajo
      const debajo = [...document.querySelectorAll(".telon")].filter((t) => t.getBoundingClientRect().top <= 26).pop();
      setOscura(!!debajo?.classList.contains("oscuro"));
    };
    mover();
    addEventListener("scroll", mover, { passive: true });
    addEventListener("resize", mover);
    return () => {
      removeEventListener("scroll", mover);
      removeEventListener("resize", mover);
    };
  }, [inicio]);

  // El menú sale del color contrario al fondo. Se decide al abrirlo para que no cambie mientras se cierra
  const alternar = () => {
    if (!abierto) setMenuClaro(compacta ? oscura : true);
    setAbierto(!abierto);
  };

  return (
    <header className={`cabecera ${inicio ? "sobre-hero" : ""} ${compacta ? "compacta" : ""} ${oscura ? "oscura" : ""} ${abierto ? "abierta" : ""} ${menuClaro ? "menu-claro" : ""}`}>
      <Link to="/" className="logo" aria-label="Jhon Castro, inicio" onClick={() => setAbierto(false)}>JC<i>.</i></Link>
      <nav id="menu" className="links-desk" aria-label="Principal">
        {enlaces.map(([t, a], i) => <EnlaceMenu key={a} texto={t} a={a} i={i} />)}
      </nav>
      <button type="button" className="burger" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} aria-controls="panel" onClick={alternar}>
        <span /><span />
      </button>
    </header>
  );
}
