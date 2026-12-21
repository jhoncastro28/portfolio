# Portafolio de Jhon Castro

Sitio personal hecho con React, TypeScript y Vite: https://jhoncastro.pages.dev

```bash
npm install
npm run dev      # servidor local
npm run build    # revisa los tipos y compila en dist/
npm run preview  # sirve lo compilado
```

Cada push a `main` se publica solo en Cloudflare Pages.

## Estructura

```
public/               Archivos que se sirven tal cual
  img/<slug>/         Portada y capturas de cada proyecto, en webp
                      Además: hoja de vida, favicon y cabeceras de seguridad
src/
  main.tsx            Arranque
  rutas.tsx           Qué página responde a cada dirección
  config/             Animaciones activas en el sitio
  datos/              Textos, proyectos, experiencia, contacto y medidas de las capturas
  hooks/              Lógica de React reutilizable
  estilos/            CSS por partes; index.css define el orden
  recursos/           Fuentes propias
  componentes/
    anillo/           Anillo 3D de proyectos: movimiento, sonido y lista alternativa
    comunes/          Piezas pequeñas: títulos, etiquetas, botones, redes
    hoja-de-vida/     Vista previa y descarga
    marco/            Cabecera, menú y pie
    retrato/          Foto de la portada y su malla interactiva
    portada/          Imagen o ilustración de cada proyecto
  paginas/
    inicio/           Página principal, con un archivo por sección
    detalle/          Página de cada proyecto: vitrina de color, cifras animadas,
                      recorrido de capturas y visor para ampliarlas
    no-encontrado/    Dirección que no existe
```

`@/` es un atajo a `src/` en los imports.

## Cambios frecuentes

- Agregar un proyecto:
  1. Sumar su objeto en `src/datos/proyectos.ts`. Los campos opcionales están descritos en `src/datos/tipos.ts`.
  2. Poner sus imágenes en `public/img/<slug>/`: `portada.webp` de 800×500 y las capturas que use.
  3. Anotar el ancho y alto de cada captura en `src/datos/medidas.ts`, para que la página reserve su espacio mientras carga.
- Cambiar colores o tamaños: `src/estilos/variables.css`
- Rotar animaciones: `src/config/animaciones.ts`
- Ajustar el anillo (tono, velocidad, perspectiva): `src/componentes/anillo/ajustes.ts`
- Actualizar la hoja de vida: reemplazar `public/Jhon-Castro-CV.pdf` y volver a exportar su vista previa, `Jhon-Castro-CV.webp`

## Créditos

El anillo 3D de proyectos adapta el movimiento y el sonido de la plantilla de Framer **Theo Nolan**, diseñada por Astro. La malla sobre el retrato es una implementación propia inspirada en la portada de **Spector** (spector.framer.website).
