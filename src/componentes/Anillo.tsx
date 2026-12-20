import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import type { Proyecto } from "../datos";
import { Portada } from "./Portada";
import { desbloquear, listo, tic, type Tono } from "./sonido";
import { useMedia } from "./util";

/*
 * Anillo 3D de proyectos. Movimiento, medidas y sonido de la plantilla de Framer "Theo Nolan",
 * diseñada por Astro, adaptados a React.
 */
const AJUSTES = {
  vueltas: 2, // veces que se repite la lista para llenar el anillo (8 proyectos × 2 = 16 tarjetas)
  ancho: 400,
  alto: 250,
  esquinas: 70, // 0 a 100
  separacion: 48,
  perspectiva: 50, // 0 plano, 100 muy inclinado
  movimiento: "push" as "push" | "linear",
  velocidad: 1, // 1 = una tarjeta cada 4 segundos
  tono: "dial" as Tono, // dial | click | bubble | pluck | wood | chime | glass
  volumen: 60,
};
/** Tarjetas que gira cada píxel de scroll, con rueda y con el dedo. */
const POR_PIXEL = { rueda: 0.006, dedo: 0.012 };
const LINEAS = 9, ENTRE_LINEAS = 9, LINEA_MAX = 44;

const TAU = Math.PI * 2;
const acotar = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
const modulo = (a: number, n: number) => ((a % n) + n) % n;
const empuje = (t: number) => {
  const i = Math.floor(t), f = t - i;
  return i + (f < 0.5 ? 4 * f * f * f : 1 - (-2 * f + 2) ** 3 / 2);
};

interface Props { proyectos: Proyecto[]; titulo: ReactNode }

export function Anillo(props: Props) {
  return useMedia("(prefers-reduced-motion: reduce)") ? <Lista {...props} /> : <Anillo3D {...props} />;
}

/** Sin movimiento: todos los proyectos a la vista, quietos. */
function Lista({ proyectos, titulo }: Props) {
  return (
    <>
      <header className="cab-sec">{titulo}</header>
      <div className="lista">
        {proyectos.map((p) => (
          <Link key={p.slug} to={`/proyectos/${p.slug}`}>
            <span className="lista-foto" data-media><Portada proyecto={p} /></span>
            <span className="lista-pie"><b>{p.nombre}</b><span>{p.categoria}</span></span>
          </Link>
        ))}
      </div>
    </>
  );
}

// Se recuerda al ir y volver de un proyecto
let silenciado = false;

function Anillo3D({ proyectos, titulo }: Props) {
  const escena = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const pulsada = useRef<{ x: number; y: number; t: number; slug: string } | null>(null);
  const abierta = useRef(false);
  const [suena, setSuena] = useState(() => !silenciado && listo());
  const navegar = useNavigate();
  const tarjetas = Array.from({ length: AJUSTES.vueltas }, () => proyectos).flat();

  useEffect(() => {
    const e = escena.current!, caja = e.querySelector<HTMLElement>(".estante")!;
    const cartas = [...e.querySelectorAll<HTMLElement>(".carta")];
    const lineas = [...e.querySelectorAll<HTMLElement>(".dial i")];
    const [nombre, categoria] = e.querySelectorAll<HTMLElement>(".dial b, .dial small");
    const n = cartas.length, rectos = cartas.map(() => 0);
    const corte = new AbortController();
    const { signal } = corte;
    const porPixel = matchMedia("(pointer: coarse)").matches ? POR_PIXEL.dedo : POR_PIXEL.rueda;
    let ancho = 1, alto = 1, inicio = 0, recorrido = 0;
    let tiempo = 0, entrada = 0, objetivo = 0, pos = 0, foco = 0, ultimo = 0, giro = 0;
    let sobre = -1, frente = -1, golpe = NaN, cuadro = 0, conTeclado = false;

    const leerScroll = () => { objetivo = acotar(scrollY - inicio, 0, recorrido) * porPixel + foco; };
    const medir = () => {
      ancho = caja.offsetWidth;
      alto = caja.offsetHeight;
      // El anillo se queda en pantalla lo justo para que el scroll pase por todos los proyectos
      recorrido = proyectos.length / porPixel;
      e.style.height = `${alto + recorrido}px`;
      inicio = e.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(caja).top);
      leerScroll();
    };

    const pintar = (dt: number) => {
      const cfg = AJUSTES;
      pos += (objetivo - pos) * (1 - Math.exp(-dt * 2.5));
      const paso = tiempo * 0.25 * cfg.velocidad;
      giro = (cfg.movimiento === "linear" ? paso : empuje(paso)) + pos - n / 4;

      // Suena solo cuando gira la persona, no el giro automático
      const marca = Math.floor(giro);
      if (marca !== golpe) {
        if (!Number.isNaN(golpe) && Math.abs(objetivo - pos) > 0.02 && !silenciado) tic(cfg.tono, cfg.volumen);
        golpe = marca;
      }

      const intro = acotar((entrada - 0.5) / 0.75, 0, 1), p = intro * intro * (3 - 2 * intro);
      const cabe = Math.min(1, (ancho * (ancho < 600 ? 0.34 : ancho < 1100 ? 0.4 : 0.45)) / cfg.ancho, (alto * 0.32) / cfg.alto);
      const radioBase = (n * (cfg.alto + Math.max(0, cfg.separacion))) / TAU;
      const chico = Math.min(cabe * 0.5, (Math.min(ancho, alto) * 0.42) / radioBase);
      const escala = chico + (cabe - chico) * p;
      const R = radioBase * escala, cw = cfg.ancho * escala, ch = cfg.alto * escala;
      const beta = (-30 + 14 * p) * (0.5 + acotar(cfg.perspectiva / 100, 0, 1)), alfa = 8 - 4 * p;
      const rx = R * 0.9, borde = ancho < 1100 ? 0.7 : 0.62;
      const ox = ancho * 0.5 * (1 - p) + (ancho * borde - rx) * p, oy = alto / 2;
      const sb = Math.sin((beta * Math.PI) / 180), sa = Math.sin((alfa * Math.PI) / 180);

      cartas.forEach((c, i) => {
        const th = ((i - giro) / n) * TAU - Math.PI / 2;
        const x = Math.cos(th) * rx, y = Math.sin(th) * R, z = -x * sb + y * sa;
        rectos[i] += ((sobre === i && p > 0.9 ? 1 : 0) - rectos[i]) * (1 - Math.exp(-dt * 12));
        const f = rectos[i];
        // Al señalarla se endereza hasta mirar de frente, sin salir de su sitio
        const recta = f > 0.001 ? ` translate3d(${cw / 2}px,${ch / 2}px,0) rotateX(${-alfa * f}deg) rotateY(${-beta * f}deg) translate3d(${-cw / 2}px,${-ch / 2}px,0)` : "";
        const cerca = acotar((Math.cos(th) + 0.15) / 0.45, 0, 1);
        const s = c.style;
        s.width = `${cw}px`;
        s.height = `${ch}px`;
        s.transform = `translate3d(${ox}px,${oy}px,0) rotateY(${beta}deg) rotateX(${alfa}deg) translate3d(${x - cw / 2}px,${y - ch / 2}px,0)${recta}`;
        s.zIndex = String(10 + Math.round(1000 + z) + (f > 0.01 ? 2000 : 0));
        s.opacity = String(1 - p * (1 - cerca));
        s.pointerEvents = cerca > 0.15 || p < 0.5 ? "auto" : "none";
        s.borderRadius = `${Math.round((cfg.esquinas / 100) * Math.min(cw, ch) * 0.1)}px`;
      });

      const lugar = giro + n / 4, fraccion = lugar - Math.floor(lugar);
      lineas.forEach((l, k) => {
        const dx = k - (LINEAS - 1) / 2 - fraccion, t = Math.min(1, Math.abs(dx) / ((LINEAS - 1) / 2 + 0.5));
        l.style.transform = `translateY(${dx * ENTRE_LINEAS}px)`;
        l.style.width = `${Math.round(LINEA_MAX * (1 - 0.7 * t))}px`;
        l.style.opacity = String(Math.max(0, 1 - t * t));
      });
      const actual = modulo(Math.round(lugar), n) % proyectos.length;
      if (actual !== frente) {
        frente = actual;
        nombre.textContent = proyectos[actual].nombre;
        categoria.textContent = proyectos[actual].categoria;
      }
    };

    const cuadroNuevo = (ahora: number) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.05);
      ultimo = ahora;
      // La entrada espera a que el anillo ocupe buena parte de la pantalla
      if (entrada > 0 || caja.getBoundingClientRect().top < innerHeight * 0.45) entrada += dt;
      if (entrada > 0 && !document.hidden && !conTeclado) tiempo += dt;
      pintar(dt);
      cuadro = requestAnimationFrame(cuadroNuevo);
    };

    cartas.forEach((c, i) => {
      // En el móvil el primer toque no debe contar como señalar
      c.addEventListener("pointerenter", (ev) => { if (ev.pointerType === "mouse") sobre = i; }, { signal });
      c.addEventListener("pointerleave", () => { if (sobre === i) sobre = -1; }, { signal });
      // Con el teclado, la tarjeta enfocada gira hasta el frente por el camino más corto
      c.addEventListener("focus", () => {
        if (!c.matches(":focus-visible")) return;
        sobre = i;
        conTeclado = true; // quieto mientras la persona lee
        foco += modulo(i - (giro + n / 4 + objetivo - pos) + n / 2, n) - n / 2;
        leerScroll();
      }, { signal });
      c.addEventListener("blur", () => { conTeclado = false; if (sobre === i) sobre = -1; }, { signal });
    });
    addEventListener("scroll", leerScroll, { passive: true, signal });
    addEventListener("resize", medir, { signal });
    const tamano = new ResizeObserver(medir); // lo de arriba también mueve la escena
    tamano.observe(document.body);
    medir();
    pos = objetivo;
    pintar(0);

    // Solo se mueve mientras está en pantalla; al salir, la entrada queda lista para repetirse
    const visible = new IntersectionObserver((es) => {
      cancelAnimationFrame(cuadro);
      if (es[es.length - 1].isIntersecting) {
        ultimo = performance.now();
        cuadro = requestAnimationFrame(cuadroNuevo);
      } else entrada = 0;
    });
    visible.observe(e);

    // El navegador solo permite sonido después de un gesto
    const gesto = (ev: Event) => {
      if (listo() || silenciado || boton.current?.contains(ev.target as Node)) return;
      desbloquear().then((ok) => { if (!signal.aborted) setSuena(ok && !silenciado); }, () => {});
    };
    for (const tipo of ["pointerdown", "keydown", "touchstart", "touchend"]) addEventListener(tipo, gesto, { capture: true, passive: true, signal });

    return () => {
      corte.abort();
      tamano.disconnect();
      visible.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, [proyectos]);

  const alternarSonido = async () => {
    silenciado = suena;
    setSuena(!suena && (await desbloquear().catch(() => false)));
  };

  // El anillo sigue girando: la tarjeta puede moverse antes de soltar, así que se abre la que se pulsó
  const pulsar = (ev: PointerEvent, slug: string) => {
    abierta.current = false;
    pulsada.current = ev.button === 0 && !(ev.ctrlKey || ev.metaKey || ev.shiftKey) ? { x: ev.clientX, y: ev.clientY, t: ev.timeStamp, slug } : null;
  };
  const soltar = (ev: PointerEvent) => {
    const a = pulsada.current;
    pulsada.current = null;
    if (!a || Math.hypot(ev.clientX - a.x, ev.clientY - a.y) >= 12 || ev.timeStamp - a.t >= 800) return;
    abierta.current = true;
    navegar(`/proyectos/${a.slug}`);
  };
  const clic = (ev: MouseEvent) => { if (abierta.current) ev.preventDefault(); };

  return (
    <div className="escena" ref={escena}>
      <div className="estante" onPointerUp={soltar} onPointerCancel={() => { pulsada.current = null; }}>
        <header className="cab-fija">{titulo}</header>
        {tarjetas.map((p, i) => {
          const copia = i >= proyectos.length; // las repetidas no se anuncian ni reciben foco
          return (
            <Link key={i} className="carta" to={`/proyectos/${p.slug}`} draggable={false} aria-label={`${p.nombre}, ${p.categoria}`}
              aria-hidden={copia || undefined} tabIndex={copia ? -1 : undefined} onPointerDown={(ev) => pulsar(ev, p.slug)} onClick={clic}>
              <Portada proyecto={p} formato="tarjeta" prioridad={i < 3} />
            </Link>
          );
        })}
        <div className="dial" aria-hidden="true">
          {Array.from({ length: LINEAS }, (_, k) => <i key={k} />)}
          <p><b /><small /></p>
        </div>
        <button type="button" className="boton-sonido" ref={boton} aria-pressed={suena} aria-label="Sonido del anillo" onClick={alternarSonido}>
          <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h2.5L8 3v10L4.5 10H2Z" fill="currentColor" />
            <path d={suena ? "M10.5 5.8a3 3 0 0 1 0 4.4M12.6 3.9a6 6 0 0 1 0 8.2" : "m11 6 4 4m0-4-4 4"} />
          </svg>
          {suena ? "Con sonido" : "Sin sonido"}
        </button>
        <div className="desenfoque" aria-hidden="true" />
      </div>
    </div>
  );
}
