/** Malla que reacciona al cursor en toda la portada. Medidas en píxeles. */
export const MALLA = {
  espacio: 26, // separación entre puntos
  opacidad: { min: 0.022, max: 0.13 }, // líneas en reposo, sobre zonas oscuras y claras
  brillo: 8, // cuánto se iluminan junto al cursor
  radio: 78, // alcance del cursor
  empuje: 20, // desplazamiento máximo de los puntos
  luzFondo: 0.12, // claridad con la que se trata el fondo negro
  color: "255, 255, 255",
};
/** Cara en la foto, como fracción de su ancho y alto. Ahí la malla casi no se ve y no salen palabras. */
export const CARA = { x: 0.522, y: 0.29, rx: 0.17, ry: 0.19, tenue: 0.28 };
/** Palabras que siguen al cursor, y cada cuántos píxeles cambian. */
export const PALABRAS = ["JAVA", "SEGURIDAD", "PRUEBAS", "PYTHON", "REACT", "APIS", "NUBE", "DATOS"];
export const CAMBIO = 60;
