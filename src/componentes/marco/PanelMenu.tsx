import { useEffect } from "react";
import { Link } from "react-router";
import { Redes } from "@/componentes/comunes";
import { contacto } from "@/datos";
import { enlaces, indice } from "./enlaces";

/** Menú a pantalla completa. Se cierra con Escape o al elegir un enlace. */
export function PanelMenu({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    document.documentElement.classList.add("menu-abierto");
    addEventListener("keydown", tecla);
    return () => {
      document.documentElement.classList.remove("menu-abierto");
      removeEventListener("keydown", tecla);
    };
  }, [abierto, cerrar]);

  return (
    <div id="panel" className={`panel ${abierto ? "visible" : ""}`} inert={!abierto}>
      <p className="panel-frase">Ingeniero de Sistemas y Computación, de Tunja.</p>
      <nav className="panel-enlaces" aria-label="Menú">
        {enlaces.map(([t, a], i) => <Link key={a} to={a} onClick={cerrar} style={{ "--i": i } as React.CSSProperties}><i aria-hidden="true">{indice(i)}</i><span>{t}</span></Link>)}
      </nav>
      <Redes />
      <a className="sub-linea panel-correo" href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
    </div>
  );
}
