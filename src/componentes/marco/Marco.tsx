import { useCallback, useState } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { useMovimiento } from "@/hooks/useMovimiento";
import { useTelones } from "@/hooks/useTelones";
import { useToque } from "@/hooks/useToque";
import { Cabecera } from "./Cabecera";
import { PanelMenu } from "./PanelMenu";

/** Lo que comparten todas las páginas: cabecera, menú y pie. */
export function Marco() {
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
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
