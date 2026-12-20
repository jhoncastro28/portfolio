import { useEffect } from "react";
import { Certificaciones } from "./secciones/Certificaciones";
import { Contacto } from "./secciones/Contacto";
import { Experiencia } from "./secciones/Experiencia";
import { Formacion } from "./secciones/Formacion";
import { Habilidades } from "./secciones/Habilidades";
import { Hero } from "./secciones/Hero";
import { Proyectos } from "./secciones/Proyectos";
import { SobreMi } from "./secciones/SobreMi";

export function Inicio() {
  useEffect(() => { document.title = "Jhon Castro"; }, []);
  return (
    <>
      <Hero />
      {/* Sube y tapa el hero, que se queda quieto detrás */}
      <div className="cortina">
        <SobreMi />
        <Proyectos />
        <Habilidades />
        <Experiencia />
        <div className="telon oscuro">
          <Formacion />
          <Certificaciones />
        </div>
        <Contacto />
      </div>
    </>
  );
}
