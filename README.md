# Portafolio de Jhon Castro

Sitio personal hecho con React, TypeScript y Vite.

```bash
npm install
npm run dev      # servidor local
npm run build    # revisa los tipos y compila en dist/
npm run preview  # sirve lo compilado
```

## Estructura

```
public/               Archivos que se sirven tal cual: hoja de vida, favicon y cabeceras de seguridad
src/
  main.tsx            Arranque
  rutas.tsx           Qué página responde a cada dirección
  config/             Animaciones activas en el sitio
  datos/              Textos, proyectos, experiencia y contacto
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
    detalle/          Página de cada proyecto
    no-encontrado/    Dirección que no existe
```

`@/` es un atajo a `src/` en los imports.

## Cambios frecuentes

- Agregar un proyecto: `src/datos/proyectos.ts`
- Cambiar colores o tamaños: `src/estilos/variables.css`
- Rotar animaciones: `src/config/animaciones.ts`
- Ajustar el anillo (tono, velocidad, perspectiva): `src/componentes/anillo/ajustes.ts`
- Actualizar la hoja de vida: reemplazar `public/Jhon-Castro-CV.pdf` y volver a exportar su vista previa, `Jhon-Castro-CV.webp`

## Créditos

El anillo 3D de proyectos adapta el movimiento y el sonido de la plantilla de Framer **Theo Nolan**, diseñada por Astro. La malla sobre el retrato es una implementación propia inspirada en la portada de **Spector** (spector.framer.website).
