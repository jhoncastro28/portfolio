/** Dibujos disponibles para la portada; están en componentes/portada/dibujos.tsx. */
export type Dibujo = "mapa" | "pedidos" | "red" | "matriz" | "montanas" | "procesos" | "cola" | "distribuciones";

export interface Proyecto {
  slug: string;
  nombre: string;
  categoria: string;
  anio: string;
  portada: Dibujo;
  color: string;
  /** Captura real en 16:10, por ejemplo "/img/petfinder.webp". Si existe, reemplaza la portada dibujada. */
  imagen?: string;
  resumen: string;
  aporte: string;
  rol: string;
  stack: string[];
  nota?: string;
  enlaces: { texto: string; url: string }[];
}
