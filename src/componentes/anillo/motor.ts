import type { Proyecto } from "@/datos";
import { AJUSTES, ENTRE_LINEAS, LINEA_MAX, LINEAS, POR_PIXEL } from "./ajustes";
import { sinPegar } from "@/hooks/sinPegar";
import { acotar, empuje, modulo, TAU } from "./matematicas";
import { preferencia, tic } from "./sonido";

/**
 * Gira las tarjetas con el scroll, el cursor y el teclado. Escribe directo en el DOM para no
 * renderizar React en cada cuadro. Devuelve la función que lo detiene.
 */
export function iniciarMotor(e: HTMLElement, proyectos: Proyecto[]) {
  const caja = e.querySelector<HTMLElement>(".estante")!;
  const cartas = [...e.querySelectorAll<HTMLElement>(".carta")];
  const lineas = [...e.querySelectorAll<HTMLElement>(".dial i")];
  const [nombre, categoria] = e.querySelectorAll<HTMLElement>(".dial b, .dial small");
  const n = cartas.length, rectos = cartas.map(() => 0);
  // Último valor escrito por tarjeta, para tocar el estilo solo cuando cambia
  const previos = cartas.map(() => ({ z: "", o: "", pe: "" }));
  const telon = e.closest(".telon");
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
    recorrido = proyectos.length / porPixel;
    e.style.height = `${alto + recorrido}px`;
    inicio = sinPegar(() => e.getBoundingClientRect().top) + scrollY - parseFloat(getComputedStyle(caja).top);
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
      if (!Number.isNaN(golpe) && Math.abs(objetivo - pos) > 0.02 && !preferencia.silenciado) tic(cfg.tono, cfg.volumen);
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
      const recta = f > 0.001 ? ` translate3d(${cw / 2}px,${ch / 2}px,0) rotateX(${-alfa * f}deg) rotateY(${-beta * f}deg) translate3d(${-cw / 2}px,${-ch / 2}px,0)` : "";
      const cerca = acotar((Math.cos(th) + 0.15) / 0.45, 0, 1);
      const s = c.style;
      // Tamaño con scale y no con width/height: así no se recalcula el diseño en cada cuadro
      s.transform = `translate3d(${ox}px,${oy}px,0) rotateY(${beta}deg) rotateX(${alfa}deg) translate3d(${x - cw / 2}px,${y - ch / 2}px,0)${recta} scale(${escala})`;
      const ant = previos[i];
      const zi = String(10 + Math.round(1000 + z) + (f > 0.01 ? 2000 : 0));
      const op = (1 - p * (1 - cerca)).toFixed(3);
      const pe = cerca > 0.15 || p < 0.5 ? "auto" : "none";
      if (zi !== ant.z) s.zIndex = ant.z = zi;
      if (op !== ant.o) s.opacity = ant.o = op;
      if (pe !== ant.pe) s.pointerEvents = ant.pe = pe;
    });

    const lugar = giro + n / 4, fraccion = lugar - Math.floor(lugar);
    lineas.forEach((l, k) => {
      const dx = k - (LINEAS - 1) / 2 - fraccion, t = Math.min(1, Math.abs(dx) / ((LINEAS - 1) / 2 + 0.5));
      // Largo con scaleX por la misma razón
      l.style.transform = `translateY(${dx * ENTRE_LINEAS}px) scaleX(${(1 - 0.7 * t).toFixed(3)})`;
      l.style.opacity = Math.max(0, 1 - t * t).toFixed(3);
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
    cuadro = requestAnimationFrame(cuadroNuevo);
    if (telon?.classList.contains("tapado")) return; // otra sección lo cubre
    if (entrada > 0 || caja.getBoundingClientRect().top < innerHeight * 0.45) entrada += dt;
    if (entrada > 0 && !document.hidden && !conTeclado) tiempo += dt;
    pintar(dt);
  };

  cartas.forEach((c, i) => {
    // En el móvil el primer toque no debe contar como señalar
    c.addEventListener("pointerenter", (ev) => { if (ev.pointerType === "mouse") sobre = i; }, { signal });
    c.addEventListener("pointerleave", () => { if (sobre === i) sobre = -1; }, { signal });
    // Con el teclado, la tarjeta enfocada gira hasta el frente por el camino más corto
    c.addEventListener("focus", () => {
      if (!c.matches(":focus-visible")) return;
      sobre = i;
      conTeclado = true;
      leerScroll(); // al enfocar, el navegador pudo haber movido la página
      foco += modulo(i - (giro + n / 4 + objetivo - pos) + n / 2, n) - n / 2;
      leerScroll();
    }, { signal });
    c.addEventListener("blur", () => { conTeclado = false; if (sobre === i) sobre = -1; }, { signal });
  });
  cartas.forEach((c) => {
    c.style.width = `${AJUSTES.ancho}px`;
    c.style.height = `${AJUSTES.alto}px`;
    c.style.borderRadius = `${Math.round((AJUSTES.esquinas / 100) * Math.min(AJUSTES.ancho, AJUSTES.alto) * 0.1)}px`;
  });
  lineas.forEach((l) => { l.style.width = `${LINEA_MAX}px`; });
  addEventListener("scroll", leerScroll, { passive: true, signal });
  addEventListener("resize", medir, { signal });
  const tamano = new ResizeObserver(medir);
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

  return () => {
    corte.abort();
    tamano.disconnect();
    visible.disconnect();
    cancelAnimationFrame(cuadro);
  };
}
