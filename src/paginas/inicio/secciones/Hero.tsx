import { Redes, Titulo } from "@/componentes/comunes";
import { HojaDeVida } from "@/componentes/hoja-de-vida";
import foto from "@/recursos/fotos/jhon.webp";

/** Con el teclado se puede volver al hero mientras la cortina lo tapa: se sube para que el foco se vea. */
const alHero = (e: React.FocusEvent) => { if (e.target.matches(":focus-visible")) scrollTo(0, 0); };

export function Hero() {
  return (
    <section className="hero" onFocus={alHero}>
      <img className="hero-foto" src={foto} width="1728" height="1840" alt="Retrato de Jhon Castro" fetchPriority="high" />
      <div className="hero-texto">
        <Redes />
        <HojaDeVida />
      </div>
      <Titulo nivel="h1" texto="Jhon Castro" margen="0px"><i /></Titulo>
    </section>
  );
}
