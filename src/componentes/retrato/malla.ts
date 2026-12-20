import { CAMBIO, CARA, MALLA, PALABRAS } from "./ajustes";

/*
 * Malla de líneas sobre una foto. Reimplementa el comportamiento de la portada de
 * spector.framer.website: los puntos se apartan del cursor y las líneas cercanas se iluminan.
 */
interface Punto { ax: number; ay: number; x: number; y: number; luz: number }
interface Linea { p: Punto; q: Punto; largo: number; base: number; op: number }

const NIVELES = 40; // las líneas se agrupan por opacidad para pintar pocos trazos
const distancia = (p: Punto, q: Punto) => Math.hypot(q.x - p.x, q.y - p.y);

interface Cara { x: number; y: number; rx: number; ry: number }
interface Escena { luz: (x: number, y: number) => number; cara: Cara }

const acotar = (v: number) => Math.min(Math.max(v, 0), 1);
const suave = (v: number) => v * v * (3 - 2 * v);
/** Distancia al centro de la cara: 1 es su contorno. */
const lejania = (c: Cara, x: number, y: number) => Math.hypot((x - c.x) / c.rx, (y - c.y) / c.ry);

/** Lee el brillo de la foto, de 0 a 1, tal como la encuadra el CSS dentro de la portada, y ubica la cara. */
function leerFoto(img: HTMLImageElement, zona: HTMLElement): Escena {
  const a = img.getBoundingClientRect(), b = zona.getBoundingClientRect();
  const ancho = img.clientWidth, alto = img.clientHeight, x0 = a.right - b.left - ancho; // la foto va pegada a la derecha
  const c = document.createElement("canvas");
  c.width = ancho;
  c.height = alto;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const e = Math.max(ancho / img.naturalWidth, alto / img.naturalHeight), w = img.naturalWidth * e, h = img.naturalHeight * e;
  const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  const ix = (ancho - w) * px, iy = (alto - h) * py;
  ctx.drawImage(img, ix, iy, w, h);
  const d = ctx.getImageData(0, 0, ancho, alto).data;
  return {
    luz(x, y) {
      const fx = Math.round(Math.min(Math.max(x - x0, 0), ancho - 1)), fy = Math.round(Math.min(Math.max(y, 0), alto - 1)), i = (fy * ancho + fx) * 4;
      const foto = suave(acotar((x - x0) / (ancho * 0.4))); // donde la foto se funde con el negro, manda el negro
      return MALLA.luzFondo * (1 - foto) + ((d[i] + d[i + 1] + d[i + 2]) / 765) * foto;
    },
    cara: { x: x0 + ix + w * CARA.x, y: iy + h * CARA.y, rx: w * CARA.rx, ry: h * CARA.ry },
  };
}

function tejer({ luz, cara }: Escena, ancho: number, alto: number) {
  const { espacio, opacidad } = MALLA;
  // Dos filas de más por lado: al apartarse los puntos no se ve el borde de la malla
  const cols = Math.ceil(ancho / espacio) + 4, filas = Math.ceil(alto / espacio) + 4;
  const puntos: Punto[] = [], lineas: Linea[] = [];
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    const x = (i - 2) * espacio, y = (j - 2) * espacio;
    puntos.push({ ax: x, ay: y, x, y, luz: luz(x, y) });
  }
  const unir = (a: number, b: number) => {
    const p = puntos[a], q = puntos[b], base = opacidad.min + ((p.luz + q.luz) / 2) * (opacidad.max - opacidad.min);
    lineas.push({ p, q, largo: distancia(p, q), base, op: 0 });
  };
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    const k = j * cols + i, derecha = i < cols - 1, abajo = j < filas - 1;
    if (derecha) unir(k, k + 1);
    if (abajo) unir(k, k + cols);
    if (derecha && abajo) unir(k, k + cols + 1);
  }
  for (const l of lineas) l.op = l.base * velo(cara, l);
  return { puntos, lineas };
}

/** Cuánto se ve una línea según lo cerca que pase de la cara. */
const velo = (c: Cara, { p, q }: Linea) => CARA.tenue + (1 - CARA.tenue) * suave(acotar((lejania(c, (p.x + q.x) / 2, (p.y + q.y) / 2) - 0.95) / 0.5));

/** Pone en marcha la malla sobre la portada y devuelve cómo detenerla. */
export function iniciarMalla(lienzo: HTMLCanvasElement, img: HTMLImageElement, palabra: HTMLElement) {
  const zona = lienzo.parentElement!, ctx = lienzo.getContext("2d")!;
  const corte = new AbortController(), { signal } = corte;
  const { radio, empuje, brillo, color } = MALLA, tope = Math.min(MALLA.opacidad.max * brillo, 0.85);
  const cursor = { x: 0, y: 0 }, centro = { x: 0, y: 0 }, rotulo = { x: 0, y: 0 }, cambio = { x: 0, y: 0 };
  let cara: Cara = { x: 0, y: 0, rx: 1, ry: 1 }, sobreEnlace = false;
  let puntos: Punto[] = [], lineas: Linea[] = [], ancho = 0, alto = 0;
  let encima = false, cuadro = 0, ultimo = 0, turno = 0;

  const pintar = () => {
    const grupos: Linea[][] = Array.from({ length: NIVELES }, () => []);
    for (const l of lineas) if (l.op > 0.008) grupos[Math.min(NIVELES - 1, Math.floor((l.op / tope) * NIVELES))].push(l);
    ctx.clearRect(0, 0, ancho, alto);
    grupos.forEach((g, i) => {
      if (!g.length) return;
      ctx.strokeStyle = `rgba(${color}, ${((i + 0.5) / NIVELES) * tope})`;
      ctx.beginPath();
      for (const { p, q } of g) { ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); }
      ctx.stroke();
    });
  };

  const paso = (ahora: number) => {
    // Mismo ritmo en pantallas de 60 y de 144 Hz
    const t = Math.min((ahora - ultimo) / 16.7, 3), hacia = (k: number) => 1 - (1 - k) ** t;
    ultimo = ahora;
    for (const [o, k] of [[centro, hacia(0.2)], [rotulo, hacia(0.08)]] as const) {
      o.x += (cursor.x - o.x) * k;
      o.y += (cursor.y - o.y) * k;
    }
    let vivo = encima;
    for (const p of puntos) {
      let tx = p.ax, ty = p.ay, k = 0.08;
      const dx = p.ax - centro.x, dy = p.ay - centro.y, d = Math.hypot(dx, dy);
      if (encima && d < radio && d > 0) {
        const a = 1 - d / radio, fuerza = (a * a * (3 - 2 * a) * empuje) / d;
        tx += dx * fuerza;
        ty += dy * fuerza;
        k = 0.15;
      }
      p.x += (tx - p.x) * hacia(k);
      p.y += (ty - p.y) * hacia(k);
      if (Math.abs(p.x - p.ax) + Math.abs(p.y - p.ay) > 0.4) vivo = true;
    }
    for (const l of lineas) {
      // Las líneas muy estiradas se apagan; las cercanas al cursor se encienden
      const estira = distancia(l.p, l.q) / l.largo, cerca = 1 - Math.hypot((l.p.x + l.q.x) / 2 - centro.x, (l.p.y + l.q.y) / 2 - centro.y) / radio;
      const meta = Math.min(tope, l.base * velo(cara, l) * (estira > 1.15 ? Math.max(0.2, 1 - (estira - 1.15) * 2.5) : 1) * (encima && cerca > 0 ? 1 + cerca * cerca * (brillo - 1) : 1));
      if (Math.abs(meta - l.op) > 0.002) vivo = true;
      l.op += (meta - l.op) * hacia(meta > l.op ? 0.08 : 0.04);
    }
    pintar();
    if (Math.hypot(rotulo.x - cambio.x, rotulo.y - cambio.y) > CAMBIO) {
      turno = (turno + 1) % PALABRAS.length;
      palabra.textContent = PALABRAS[turno];
      Object.assign(cambio, rotulo);
    }
    palabra.style.transform = `translate(${rotulo.x + 14}px, ${rotulo.y - 14}px)`;
    // Sin palabras sobre la cara ni sobre los enlaces
    const libre = [0, 0.5, 1].every((f) => lejania(cara, rotulo.x + 14 + palabra.offsetWidth * f, rotulo.y - 5) > 1.1);
    palabra.classList.toggle("visible", encima && libre && !sobreEnlace);
    cuadro = vivo ? requestAnimationFrame(paso) : 0; // en reposo no gasta nada
  };
  const andar = () => {
    if (cuadro) return;
    ultimo = performance.now();
    cuadro = requestAnimationFrame(paso);
  };

  const medir = () => {
    if (!img.naturalWidth || !zona.clientWidth || (ancho === zona.clientWidth && alto === zona.clientHeight)) return;
    ancho = zona.clientWidth;
    alto = zona.clientHeight;
    const r = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = ancho * r;
    lienzo.height = alto * r;
    ctx.scale(r, r);
    const escena = leerFoto(img, zona);
    cara = escena.cara;
    ({ puntos, lineas } = tejer(escena, ancho, alto));
    pintar();
  };

  const salir = () => { encima = false; palabra.classList.remove("visible"); };
  zona.addEventListener("pointermove", (ev) => {
    if (!puntos.length) return;
    const c = zona.getBoundingClientRect();
    cursor.x = ev.clientX - c.left;
    cursor.y = ev.clientY - c.top;
    if (!encima) { // empieza donde está el cursor, sin barrer la portada
      Object.assign(centro, cursor);
      Object.assign(rotulo, cursor);
      Object.assign(cambio, cursor);
      encima = true;
    }
    sobreEnlace = !!(ev.target as Element).closest("a, button");
    andar();
  }, { signal });
  zona.addEventListener("pointerleave", salir, { signal });
  addEventListener("blur", salir, { signal });

  palabra.textContent = PALABRAS[0];
  const tamano = new ResizeObserver(medir);
  tamano.observe(zona);
  img.addEventListener("load", medir, { signal });
  medir();

  return () => {
    corte.abort();
    tamano.disconnect();
    cancelAnimationFrame(cuadro);
  };
}
