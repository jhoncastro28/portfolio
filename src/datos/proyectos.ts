import type { Proyecto } from "./tipos";

// Para agregar un proyecto basta con sumar un objeto a esta lista.
export const proyectos: Proyecto[] = [
  {
    slug: "petfinder", nombre: "PetFinder", categoria: "Full stack e IA", anio: "2026", portada: "mapa", color: "#8e1f3f",
    resumen: "Plataforma para reportar y encontrar mascotas perdidas. Analiza la foto, sugiere especie, color y raza, y busca coincidencias entre reportes.",
    aporte: "Construí casi todo el frontend. En la API trabajé en los reportes, la búsqueda semántica, la renovación de sesiones, el almacenamiento de imágenes y las pruebas.",
    rol: "Desarrollador principal del frontend y colaborador en la API",
    stack: ["React", "NestJS", "TypeScript", "Azure Cosmos DB", "Azure Blob Storage", "Gemini"],
    enlaces: [
      { texto: "Código de la web", url: "https://github.com/petFinderUptc/frontend-petFinder" },
      { texto: "Código de la API", url: "https://github.com/petFinderUptc/backend-petFinder" },
    ],
  },
  {
    slug: "almendros", nombre: "Almendros", categoria: "Gestión de inventario y ventas", anio: "2025", portada: "pedidos", color: "#e2a21b",
    resumen: "Sistema para que un negocio administre sus productos, precios, inventario, proveedores, clientes y ventas. Incluye un portal web para los empleados y una aplicación móvil donde cada cliente consulta sus compras y el detalle de cada una.",
    aporte: "Aporté en la aplicación móvil, donde desarrollé la mayor parte: inicio de sesión con documento, historial y detalle de compras, perfil y pruebas unitarias. En la API trabajé en el acceso de los clientes y en las consultas que usa la aplicación.",
    rol: "Colaborador en la app móvil y la API, en equipo",
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "Jest"],
    enlaces: [{ texto: "Código de la app", url: "https://github.com/gabo8191/mobile-almendros" }],
  },
  {
    slug: "smartgrids", nombre: "SmartGrids", categoria: "Simulación", anio: "2025", portada: "red", color: "#1f6b52",
    resumen: "Simulador de demanda en redes eléctricas inteligentes. Compara consumo fijo, respuesta a la demanda y red inteligente.",
    aporte: "Trabajé en el motor de simulación, la API y el panel que muestra los resultados.",
    rol: "Desarrollador principal, en equipo",
    stack: ["Python", "FastAPI", "SimPy", "NumPy", "React", "D3"],
    enlaces: [{ texto: "Código", url: "https://github.com/PedroCruz00/SmartGrids-Simulation" }],
  },
  {
    slug: "clasificadores", nombre: "Comparador de clasificadores", categoria: "Machine learning", anio: "2025", portada: "matriz", color: "#5f9fc4",
    resumen: "Compara cinco algoritmos para clasificar los ingresos diarios de cafeterías en bajo, medio y alto.",
    aporte: "Participé en el desarrollo del análisis, la búsqueda de hiperparámetros y los reportes. El README registra una exactitud de 0.90 para el mejor modelo.",
    rol: "Desarrollador, en un equipo de tres",
    stack: ["Python", "Regresión logística", "SVM", "Random Forest", "Red neuronal"],
    enlaces: [{ texto: "Código", url: "https://github.com/jhoncastro28/Machine-Learning-Algorithms" }],
  },
  {
    slug: "d-una", nombre: "D’una", categoria: "Prototipo móvil", anio: "2026", portada: "montanas", color: "#c9502b",
    resumen: "Aplicación para descubrir y publicar eventos culturales en Boyacá, con mapa, filtros y favoritos.",
    aporte: "Desarrollé las pantallas, la navegación, el mapa del departamento y el panel de administración.",
    rol: "Desarrollador",
    stack: ["React Native", "Expo", "TypeScript", "React Navigation"],
    nota: "Es un prototipo: funciona con datos de ejemplo guardados en el teléfono, sin servidor.",
    enlaces: [{ texto: "Código", url: "https://github.com/jhoncastro28/D-una" }],
  },
  {
    slug: "planificador", nombre: "Planificador de procesos", categoria: "Sistemas operativos", anio: "2025", portada: "procesos", color: "#4b3a63",
    resumen: "Simulador en tiempo real que compara los algoritmos FCFS, SJF y SRTF, con tiempos de espera y de retorno.",
    aporte: "Colaboré en el simulador, que permite ver cómo avanza cada proceso.",
    rol: "Desarrollador, en un equipo de tres",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    enlaces: [{ texto: "Código", url: "https://github.com/jhoncastro28/process-scheduler-simulator" }],
  },
  {
    slug: "colas", nombre: "Teoría de colas", categoria: "Investigación de operaciones", anio: "2025", portada: "cola", color: "#e58aa0",
    resumen: "Simulador de cuatro modelos de colas que contrasta lo simulado con las fórmulas teóricas.",
    aporte: "Colaboré en el simulador, que incluye una aplicación web con animaciones y gráficas.",
    rol: "Desarrollador, en equipo",
    stack: ["Python", "JavaScript", "Canvas", "Chart.js"],
    enlaces: [{ texto: "Código", url: "https://github.com/jdCarrillo15/Proyecto-IO-modelos-de-colas" }],
  },
  {
    slug: "datos-sinteticos", nombre: "Datos sintéticos", categoria: "Redes generativas", anio: "2025", portada: "distribuciones", color: "#3f6f7d",
    resumen: "Generador de datos tabulares sintéticos con tres tipos de redes generativas antagónicas.",
    aporte: "Desarrollé el preprocesamiento, el entrenamiento que se puede reanudar y la comparación entre datos reales y generados.",
    rol: "Desarrollador",
    stack: ["Python", "TensorFlow", "Keras", "YAML"],
    enlaces: [{ texto: "Código", url: "https://github.com/jhoncastro28/Synthetic-Data-Generator" }],
  },
];
