import { Flecha } from "./Flecha";

const logos = {
  correo: "M2 4h20a2 2 0 0 1 2 2v.4l-12 7.2L0 6.4V6a2 2 0 0 1 2-2Zm22 4.7V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V8.7l12 7.2Z",
};

interface Props { logo: keyof typeof logos; texto: string; dato: string; url: string }

/** Botón con logo y, debajo, el dato escrito para quien prefiera copiarlo. */
export function BotonContacto({ logo, texto, dato, url }: Props) {
  const contenido = <><svg viewBox="0 0 24 24" aria-hidden="true"><path d={logos[logo]} fill="currentColor" /></svg>{texto}</>;
  return (
    <div>
      <a className="cta" href={url} {...(url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
        <span className="cta-texto">{contenido}</span>
        <span className="wipe" aria-hidden="true"><span className="cta-texto">{contenido}</span></span>
        <Flecha />
      </a>
      <p>{dato}</p>
    </div>
  );
}
