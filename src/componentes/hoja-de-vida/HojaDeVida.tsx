import { useRef } from "react";

const PDF = "/Jhon-Castro-CV.pdf";
// Imagen de la página del PDF: los celulares no muestran PDF incrustados. Si cambia el PDF, hay que volver a generarla.
const IMAGEN = "/Jhon-Castro-CV.webp";

/** Botón que abre la hoja de vida en una ventana; desde ahí se descarga. */
export function HojaDeVida() {
  const ventana = useRef<HTMLDialogElement>(null);
  const raiz = document.documentElement.classList;
  const abrir = () => { ventana.current!.showModal(); raiz.add("menu-abierto"); };
  const cerrar = () => ventana.current!.close();
  return (
    <>
      <button type="button" className="sub-linea ver-cv" aria-haspopup="dialog" onClick={abrir}>Ver hoja de vida ↗</button>
      <dialog ref={ventana} className="cv" aria-labelledby="cv-titulo" onClose={() => raiz.remove("menu-abierto")} onClick={(e) => { if (!(e.target as Element).closest(".cv-barra, img")) cerrar(); }}>
        <div className="cv-barra">
          <h2 id="cv-titulo">Hoja de vida</h2>
          <a className="cv-abrir" href={PDF} target="_blank" rel="noreferrer">Abrir PDF ↗</a>
          <a className="cv-descargar" href={PDF} download>Descargar ↓</a>
          <button type="button" className="cv-cerrar" aria-label="Cerrar" onClick={cerrar}><span /><span /></button>
        </div>
        <div className="cv-hoja" tabIndex={0} role="group" aria-label="Vista previa">
          <img src={IMAGEN} width="1615" height="2090" loading="lazy" alt="Hoja de vida de Jhon Castro. El texto completo está en el PDF." />
        </div>
      </dialog>
    </>
  );
}
