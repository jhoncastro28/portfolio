import { useSonido } from "./useSonido";

export function BotonSonido() {
  const { boton, suena, alternar } = useSonido();
  return (
    <button type="button" className="boton-sonido" ref={boton} aria-pressed={suena} aria-label="Sonido del anillo" onClick={alternar}>
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 6h2.5L8 3v10L4.5 10H2Z" fill="currentColor" />
        <path d={suena ? "M10.5 5.8a3 3 0 0 1 0 4.4M12.6 3.9a6 6 0 0 1 0 8.2" : "m11 6 4 4m0-4-4 4"} />
      </svg>
      {suena ? "Con sonido" : "Sin sonido"}
    </button>
  );
}
