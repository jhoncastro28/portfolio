import type { Tono } from "./sonido";

/*
 * Anillo 3D de proyectos. Movimiento, medidas y sonido de la plantilla de Framer "Theo Nolan",
 * diseñada por Astro, adaptados a React.
 */
export const AJUSTES = {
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
export const POR_PIXEL = { rueda: 0.006, dedo: 0.012 };
/** Líneas del dial: cantidad, separación y largo máximo. */
export const LINEAS = 9, ENTRE_LINEAS = 9, LINEA_MAX = 44;
