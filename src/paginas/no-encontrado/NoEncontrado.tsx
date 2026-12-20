import { useEffect } from "react";
import { Link } from "react-router";

export function NoEncontrado() {
  useEffect(() => { document.title = "No encontrado | Jhon Castro"; }, []);
  return <section className="detalle vacio"><h1>Esta página no existe</h1><p><Link className="sub-linea" to="/">Volver al inicio</Link></p></section>;
}
