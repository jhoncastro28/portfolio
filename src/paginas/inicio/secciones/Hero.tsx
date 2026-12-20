import { Redes, Titulo } from "@/componentes/comunes";
import { HojaDeVida } from "@/componentes/hoja-de-vida";
import { Retrato } from "@/componentes/retrato";

/** Con el teclado se puede volver al hero mientras la cortina lo tapa: se sube para que el foco se vea. */
const alHero = (e: React.FocusEvent) => { if (e.target.matches(":focus-visible")) scrollTo(0, 0); };

export function Hero() {
  return (
    <section className="hero" onFocus={alHero}>
      <Retrato />
      <div className="hero-texto">
        <Redes />
        <HojaDeVida />
      </div>
      <Titulo nivel="h1" texto="Jhon Castro" margen="0px"><i /></Titulo>
    </section>
  );
}
