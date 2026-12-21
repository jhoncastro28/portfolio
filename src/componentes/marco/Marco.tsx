import { useCallback, useLayoutEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from "react-router";
import { useMovimiento } from "@/hooks/useMovimiento";
import { useTelones } from "@/hooks/useTelones";
import { useToque } from "@/hooks/useToque";
import { Cabecera } from "./Cabecera";
import { PanelMenu } from "./PanelMenu";

/** Lo que comparten todas las páginas: cabecera, menú y pie. */
export function Marco() {
  const { pathname, hash } = useLocation();
  const tipo = useNavigationType();
  const [abierto, setAbierto] = useState(false);
  // Al abrir otra página, arriba del todo. En el celular el scroll por inercia puede seguir andando
  // tras el toque y el navegador ignora el salto: se corta un instante y se vuelve a subir.
  useLayoutEffect(() => {
    if (tipo === "POP" || hash) return;
    const raiz = document.documentElement;
    raiz.style.overflow = "hidden";
    scrollTo(0, 0);
    const cuadro = requestAnimationFrame(() => { raiz.style.overflow = ""; scrollTo(0, 0); });
    return () => { cancelAnimationFrame(cuadro); raiz.style.overflow = ""; };
  }, [pathname]);
  const cerrar = useCallback(() => setAbierto(false), []);
  useMovimiento(pathname);
  useTelones();
  useToque();

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Cabecera inicio={pathname === "/"} abierto={abierto} setAbierto={setAbierto} />
      <PanelMenu abierto={abierto} cerrar={cerrar} />
      <main id="contenido" key={pathname} className="pagina" inert={abierto}><Outlet /></main>
      <footer className="pie" inert={abierto}>
        <span>© {new Date().getFullYear()} Jhon Castro</span>
      </footer>
      <ScrollRestoration />
    </>
  );
}
