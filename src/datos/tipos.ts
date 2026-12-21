/** Dibujos disponibles para la portada; están en componentes/portada/dibujos.tsx. */
export type Dibujo = "mapa" | "pedidos" | "red" | "matriz" | "montanas" | "procesos" | "cola" | "distribuciones";

/** Una captura del proyecto en marcha. El ancho y el alto salen de datos/medidas.ts. */
export interface Captura {
  src: string;
  titulo: string;
  texto: string;
  /** Descripción para quien no ve la imagen; si falta se usa el título. */
  alt?: string;
}

/** Un tramo del recorrido: capturas seguidas que cuentan una misma parte del uso. */
export interface Tramo {
  titulo: string;
  intro?: string;
  /** "pantalla" para web o escritorio, "movil" para teléfono (van en fila), "grafica" para figuras de fondo blanco. */
  formato: "pantalla" | "movil" | "grafica";
  capturas: Captura[];
}

export interface Proyecto {
  slug: string;
  nombre: string;
  categoria: string;
  anio: string;
  portada: Dibujo;
  color: string;
  /** Captura real en 16:10, por ejemplo "/img/petfinder.webp". Si existe, reemplaza la portada dibujada. */
  imagen?: string;
  /** Capturas para la franja de color del detalle: una de pantalla o hasta tres de teléfono. */
  vitrina?: string[];
  resumen: string;
  aporte: string;
  rol: string;
  stack: string[];
  nota?: string;
  /** Enlace al trabajo de quien colaboró, mostrado después de la nota. */
  credito?: { antes: string; enlace: string; url: string };
  /** Cifras que resumen un resultado verificable. */
  cifras?: { valor: string; texto: string }[];
  /** Cómo funciona, paso a paso. */
  pasos?: { titulo: string; texto: string }[];
  recorrido?: Tramo[];
  /** Decisiones técnicas que vale la pena contar. */
  tecnica?: { titulo: string; texto: string }[];
  enlaces: { texto: string; url: string; detalle?: string }[];
  /** Dirección donde se puede usar el proyecto publicado. */
  demo?: string;
}
