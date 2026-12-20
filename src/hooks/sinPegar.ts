/**
 * Ejecuta algo con los telones en su lugar natural. Mientras están pegados, su posición
 * en pantalla no dice dónde quedan en la página. No alcanza a verse: todo pasa en el mismo cuadro.
 */
export function sinPegar<T>(accion: () => T): T {
  const raiz = document.documentElement;
  raiz.classList.add("sin-pegar");
  try { return accion(); } finally { raiz.classList.remove("sin-pegar"); }
}
