import type { Proyecto } from "./tipos";

/** Ruta de una captura dentro de public/img/<slug>/. */
const img = (slug: string) => (nombre: string) => `/img/${slug}/${nombre}.webp`;
const pf = img("petfinder"), al = img("almendros"), sg = img("smartgrids"), cl = img("clasificadores"), du = img("d-una"), ds = img("datos-sinteticos");
const pl = img("planificador"), co = img("colas");

// Para agregar un proyecto basta con sumar un objeto a esta lista. Solo los primeros campos son obligatorios.
export const proyectos: Proyecto[] = [
  {
    slug: "petfinder", nombre: "PetFinder", categoria: "Full stack e IA", anio: "2026", portada: "mapa", color: "#8e1f3f", imagen: "/img/petfinder/portada.webp",
    vitrina: [pf("inicio")],
    resumen: "Plataforma para reportar y encontrar mascotas perdidas. Analiza la foto, sugiere especie, color y raza, y busca coincidencias entre reportes de mascotas perdidas y encontradas.",
    aporte: "Construí casi todo el frontend web y la demo móvil. En la API también trabajé bastante: los reportes, la búsqueda semántica, la renovación de sesiones, el almacenamiento de imágenes y las pruebas.",
    rol: "Desarrollador principal del frontend y de la app móvil, y colaborador activo en la API",
    stack: ["React", "React Native", "NestJS", "TypeScript", "Azure Cosmos DB", "Azure Blob Storage", "Gemini"],
    cifras: [
      { valor: "3", texto: "aplicaciones sobre la misma API: web, móvil y panel de administración" },
      { valor: "4", texto: "criterios para cruzar reportes: especie, tipo, descripción y distancia" },
    ],
    pasos: [
      { titulo: "Alguien publica un reporte", texto: "Sube la foto de la mascota, indica si la perdió o la encontró, la describe y marca el lugar en el mapa buscando la dirección. Con Gemini activo, la foto se analiza y el formulario sugiere especie, color y raza." },
      { titulo: "La API lo guarda", texto: "La imagen va a Azure Blob Storage y el reporte a Cosmos DB. Con la descripción se genera un resumen corto y un vector que luego sirve para comparar textos." },
      { titulo: "Se buscan coincidencias", texto: "El sistema cruza el reporte nuevo con los del tipo contrario (perdido contra encontrado) de la misma especie. Mide qué tan parecidas son las descripciones y a qué distancia están, y devuelve un porcentaje." },
      { titulo: "La persona recibe el aviso", texto: "Si hay una posible coincidencia aparece de inmediato, con el porcentaje y los kilómetros. También queda en las notificaciones." },
      { titulo: "Seguimiento hasta el reencuentro", texto: "Desde el panel, cada usuario edita sus reportes, los marca como resueltos o los elimina. El administrador ve todos los reportes y los usuarios de la plataforma." },
    ],
    recorrido: [
      {
        titulo: "Buscar", formato: "pantalla",
        intro: "Cualquier persona, sin cuenta, puede revisar los reportes activos y entrar al detalle de cada uno.",
        capturas: [
          { src: pf("busqueda"), titulo: "Reportes activos", texto: "Cada tarjeta muestra la foto, la especie, si está perdida o encontrada, el estado y el tamaño." },
          { src: pf("filtros"), titulo: "Filtros", texto: "La búsqueda se puede cerrar por tipo, especie, tamaño, color y raza." },
          { src: pf("detalle"), titulo: "Detalle con resumen", texto: "Arriba de los datos aparece un resumen corto del caso. Más abajo están el contacto, la ubicación y la fecha.", alt: "Detalle del reporte de un perro perdido con su foto y el resumen generado" },
        ],
      },
      {
        titulo: "Publicar y encontrar", formato: "pantalla",
        intro: "La parte central: publicar un reporte y que el sistema encuentre el reporte que se le parece.",
        capturas: [
          { src: pf("publicar"), titulo: "Formulario de reporte", texto: "Foto, especie, tipo, color, raza, tamaño, descripción, contacto y ubicación. Los campos obligatorios están marcados." },
          { src: pf("coincidencia"), titulo: "Aviso de coincidencia", texto: "Al publicar un perro encontrado cerca de la Plaza de Bolívar, el sistema avisa que puede ser Toby, reportado como perdido." },
          { src: pf("coincidencia-detalle"), titulo: "Porcentaje y distancia", texto: "El aviso muestra un 54 % de coincidencia y que el otro reporte está a 0,76 km.", alt: "Aviso de posible coincidencia con 54 por ciento y 0,759 kilómetros de distancia" },
        ],
      },
      {
        titulo: "La cuenta del usuario", formato: "pantalla",
        capturas: [
          { src: pf("panel"), titulo: "Panel", texto: "Totales de reportes, accesos rápidos para publicar o buscar, y la actividad reciente." },
          { src: pf("mis-reportes"), titulo: "Mis reportes", texto: "Desde aquí se ve, edita, marca como resuelto o elimina cada reporte." },
          { src: pf("notificaciones"), titulo: "Notificaciones", texto: "Avisos de reportes publicados y de coincidencias, con opción de marcarlos como leídos." },
          { src: pf("configuracion"), titulo: "Configuración", texto: "Tema claro, oscuro o del sistema, preferencias de notificación, cambio de contraseña, privacidad y eliminación de la cuenta." },
          { src: pf("modo-oscuro-busqueda"), titulo: "Modo oscuro", texto: "Toda la aplicación tiene su versión oscura. Aquí, la búsqueda de reportes." },
        ],
      },
      {
        titulo: "Comunidad y administración", formato: "pantalla",
        capturas: [
          { src: pf("estadisticas"), titulo: "Estadísticas", texto: "Distribución de los reportes y tasa de reencuentros de la comunidad." },
          { src: pf("admin"), titulo: "Panel de administración", texto: "Todos los reportes en una tabla con búsqueda, y una pestaña aparte para los usuarios." },
        ],
      },
    ],
    tecnica: [
      { titulo: "API por capas", texto: "El backend en NestJS sigue arquitectura limpia: presentación, aplicación, dominio e infraestructura." },
      { titulo: "IA con plan B", texto: "Gemini analiza la foto, genera el resumen y crea los vectores de texto. Si no responde, la API usa un respaldo y la plataforma sigue funcionando: los resúmenes salen de una plantilla y las coincidencias se calculan igual." },
      { titulo: "Sesiones e imágenes", texto: "Inicio de sesión con JWT y renovación automática del token. Las fotos se suben a Blob Storage y se sirven con enlaces firmados." },
      { titulo: "Frontend web", texto: "React con Vite y Tailwind, rutas públicas y protegidas, mapas con Leaflet y animaciones con Framer Motion. Se despliega en Azure Static Web Apps con GitHub Actions." },
      { titulo: "App móvil", texto: "React Native con Expo. Consume la misma API y aprovecha el teléfono: toma la foto con la cámara, ubica el reporte con el GPS y recibe notificaciones push." },
      { titulo: "Pruebas", texto: "Pruebas unitarias y de extremo a extremo con Jest en la API, con Husky y GitHub Actions revisando cada cambio." },
    ],
    enlaces: [
      { texto: "Web en GitHub", url: "https://github.com/petFinderUptc/frontend-petFinder", detalle: "React, Vite y Tailwind" },
      { texto: "API en GitHub", url: "https://github.com/petFinderUptc/backend-petFinder", detalle: "NestJS, Cosmos DB, Blob Storage y Gemini" },
      { texto: "App móvil en GitHub", url: "https://github.com/petFinderUptc/mobile-petFinder", detalle: "React Native y Expo" },
    ],
  },
  {
    slug: "almendros", nombre: "Almendros", categoria: "Gestión de inventario y ventas", anio: "2025", portada: "pedidos", color: "#e2a21b", imagen: "/img/almendros/portada.webp",
    vitrina: [al("movil-ingreso"), al("movil-compras"), al("movil-detalle")],
    resumen: "Sistema para que un negocio administre sus productos, precios, inventario, proveedores, clientes y ventas. Incluye un portal web para los empleados y una aplicación móvil donde cada cliente consulta sus compras y el detalle de cada una.",
    aporte: "Contribuí en la aplicación móvil con el inicio de sesión con documento, el historial y detalle de compras, el perfil y pruebas unitarias. En la API aporté en el acceso de los clientes y en las consultas que usa la aplicación.",
    rol: "Contribuidor en la app móvil y la API",
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Jest"],
    cifras: [
      { valor: "3", texto: "piezas: API, portal web para empleados y app móvil para clientes" },
      { valor: "7", texto: "módulos de negocio en la API, de usuarios a inventario" },
    ],
    pasos: [
      { titulo: "El negocio carga su catálogo", texto: "Desde el portal, los empleados registran productos, precios y proveedores. Cada uno entra con su usuario y su rol." },
      { titulo: "El inventario se mueve", texto: "Las entradas y salidas quedan registradas con el motivo y la persona que las hizo, así se sabe por qué cambió el stock." },
      { titulo: "Se registran las ventas", texto: "Cada venta lleva cliente, productos, cantidades y método de pago, y luego se puede buscar por fechas." },
      { titulo: "Se sacan reportes", texto: "El portal genera reportes de inventario y de ventas en Excel." },
      { titulo: "El cliente consulta desde el teléfono", texto: "En la app móvil entra con su tipo y número de documento, sin contraseña, y ve sus compras con el estado, los productos y el total." },
    ],
    recorrido: [
      {
        titulo: "App móvil del cliente", formato: "movil",
        intro: "La parte en la que contribuí. Pensada para que el cliente revise sus compras sin crear una cuenta.",
        capturas: [
          { src: al("movil-ingreso"), titulo: "Ingreso con documento", texto: "Tipo y número de documento. Nada más." },
          { src: al("movil-compras"), titulo: "Mis compras", texto: "Historial con número de orden, estado, productos, método de pago y total." },
          { src: al("movil-detalle"), titulo: "Detalle de compra", texto: "Productos, cantidades y resumen del pago." },
          { src: al("movil-perfil"), titulo: "Perfil", texto: "Datos del cliente y opciones de la cuenta." },
        ],
      },
      {
        titulo: "Portal de empleados", formato: "pantalla",
        intro: "El portal web lo hizo otro integrante del equipo. Lo muestro porque es la otra cara del sistema y consume la misma API.",
        capturas: [
          { src: al("portal-panel"), titulo: "Panel principal", texto: "Ventas del día, productos, clientes, accesos rápidos y ventas recientes." },
          { src: al("portal-productos"), titulo: "Productos", texto: "Catálogo con stock y estado del inventario." },
          { src: al("portal-nueva-venta"), titulo: "Nueva venta", texto: "Formulario para registrar una venta a un cliente." },
          { src: al("portal-ventas"), titulo: "Ventas", texto: "Listado con búsqueda y filtro por fechas." },
          { src: al("portal-inventario"), titulo: "Movimientos de inventario", texto: "Entradas y salidas con motivo y responsable." },
          { src: al("portal-reportes"), titulo: "Reportes", texto: "Exportación de inventario y ventas a Excel." },
          { src: al("portal-proveedores"), titulo: "Proveedores", texto: "Gestión de proveedores con sus datos de contacto." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Acceso separado para clientes", texto: "Los clientes de la app no son empleados, así que la API tiene una estrategia JWT y un guard propios para ellos, con permisos distintos a los del portal." },
      { titulo: "API en NestJS", texto: "Módulos de usuarios, clientes, proveedores, productos, precios, ventas e inventario sobre PostgreSQL con Prisma. Documentada con Swagger y protegida con Helmet y límite de peticiones." },
      { titulo: "App con Expo Router", texto: "Rutas por archivos, código organizado por funcionalidad (autenticación y pedidos) y el token guardado en el almacenamiento seguro del teléfono." },
      { titulo: "Calidad", texto: "Pruebas con Jest, integración continua en GitHub Actions y análisis con SonarQube." },
    ],
    enlaces: [{ texto: "App en GitHub", url: "https://github.com/gabo8191/mobile-almendros", detalle: "React Native, Expo y TypeScript" }],
  },
  {
    slug: "smartgrids", nombre: "SmartGrids", categoria: "Simulación", anio: "2025", portada: "red", color: "#1f6b52", imagen: "/img/smartgrids/portada.webp",
    vitrina: [sg("comparativa")],
    resumen: "Simulador de demanda en redes eléctricas inteligentes. Compara tres formas de gestionar el consumo: consumo fijo, respuesta a la demanda y red inteligente.",
    aporte: "Trabajé en el motor de simulación, la API y el panel que muestra los resultados.",
    rol: "Desarrollador principal, en equipo",
    stack: ["Python", "FastAPI", "SimPy", "NumPy", "React", "D3"],
    cifras: [
      { valor: "47,6 %", texto: "menos demanda pico con red inteligente en un día laboral simulado" },
      { valor: "93", texto: "consumidores simulados: 60 hogares, 25 comercios y 8 industrias" },
      { valor: "50", texto: "corridas de Monte Carlo para calcular intervalos de confianza" },
    ],
    pasos: [
      { titulo: "Se arma el escenario", texto: "Cuántos hogares, comercios e industrias hay, cuántas horas se simulan, a qué hora empieza, si es día laboral o fin de semana y qué estrategia se usa." },
      { titulo: "Cada consumidor cambia de estado", texto: "Una cadena de Markov mueve la demanda, hora a hora, entre siete niveles que van de muy baja a pico. Cada tipo de consumidor tiene su propio perfil a lo largo del día." },
      { titulo: "El sistema reacciona", texto: "El precio sube con la demanda y cada consumidor responde según su elasticidad. En la red inteligente entran además almacenamiento y energía renovable." },
      { titulo: "Se repite muchas veces", texto: "Monte Carlo corre la misma simulación con condiciones iniciales distintas. Con eso se calcula el promedio y un intervalo de confianza del 95 %." },
      { titulo: "Se compara contra la base", texto: "El resultado se mide frente al consumo fijo: demanda pico y promedio, factor de carga, emisiones de CO₂ y costos." },
    ],
    recorrido: [
      {
        titulo: "Configurar y simular", formato: "pantalla",
        capturas: [
          { src: sg("configuracion"), titulo: "Configuración de la red", texto: "Consumidores por tipo, duración, hora de inicio, tipo de día, estrategia y número de corridas de Monte Carlo." },
          { src: sg("indicadores"), titulo: "Indicadores", texto: "Demanda pico y promedio, factor de carga, consumo total, impacto ambiental y económico, y lo que se ganó frente al consumo fijo." },
          { src: sg("comparativa"), titulo: "Curva de demanda", texto: "Hora a hora, la red inteligente contra el consumo fijo, con la banda de confianza y el precio dinámico. El pico bajó de 674,9 kW a 353,9 kW." },
        ],
      },
      {
        titulo: "Ver la red", formato: "pantalla",
        capturas: [
          { src: sg("red"), titulo: "Red de distribución", texto: "Mapa interactivo hecho con D3: la subestación en el centro y cada hogar, comercio e industria conectado a ella." },
          { src: sg("industria"), titulo: "Detalle de un nodo", texto: "Al hacer clic en un consumidor se abre su ficha con el tipo y el consumo." },
          { src: sg("modo-oscuro"), titulo: "Modo oscuro", texto: "Los mismos resultados con el tema oscuro." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Cuatro técnicas de simulación juntas", texto: "Cadenas de Markov para los estados de demanda, dinámica de sistemas para la relación entre precio, renovables y almacenamiento, eventos discretos con SimPy y Monte Carlo para medir la incertidumbre." },
      { titulo: "API sencilla", texto: "FastAPI con un endpoint que recibe el escenario, validado con Pydantic, y devuelve la serie de tiempo, los indicadores, la comparación con el consumo fijo y los datos de la red." },
      { titulo: "Panel en React", texto: "Gráficas de demanda con bandas de confianza, tarjetas de indicadores y la red como grafo interactivo con D3." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/PedroCruz00/SmartGrids-Simulation", detalle: "API en FastAPI y panel en React" }],
  },
  {
    slug: "clasificadores", nombre: "Comparador de clasificadores", categoria: "Machine learning", anio: "2025", portada: "matriz", color: "#5f9fc4", imagen: "/img/clasificadores/portada.webp",
    vitrina: [cl("metricas")],
    resumen: "Compara cinco algoritmos para clasificar los ingresos diarios de cafeterías en bajo, medio y alto, y deja un reporte completo de cada ejecución.",
    aporte: "Participé en el desarrollo del análisis, la búsqueda de hiperparámetros y los reportes. SVM y Random Forest llegaron a 0,895 de exactitud.",
    rol: "Desarrollador, en un equipo de tres",
    stack: ["Python", "scikit-learn", "pandas", "Matplotlib", "Tkinter"],
    cifras: [
      { valor: "0,895", texto: "de exactitud con SVM y Random Forest sobre 400 registros de prueba" },
      { valor: "5", texto: "algoritmos comparados con las mismas reglas" },
      { valor: "2 000", texto: "registros de cafeterías, con seis variables cada uno" },
    ],
    pasos: [
      { titulo: "Se preparan los datos", texto: "Se carga el dataset de Kaggle y el ingreso diario se convierte en tres clases: bajo, medio y alto. Se separa un 20 % para la prueba final." },
      { titulo: "Se exploran", texto: "Histogramas de cada variable, mapa de correlaciones y dispersión por pares, para entender qué variables pesan más antes de entrenar." },
      { titulo: "Se entrenan cinco modelos", texto: "Regresión logística, SVM, árbol de decisión, Random Forest y red neuronal. Cada uno ajusta sus hiperparámetros con búsqueda aleatoria y validación cruzada." },
      { titulo: "Se evalúan igual", texto: "Exactitud, precisión, recall y F1 sobre los mismos 400 registros, más la matriz de confusión de cada modelo." },
      { titulo: "Queda todo registrado", texto: "La ejecución guarda los modelos, las gráficas, una tabla comparativa y el hash del dataset, para poder repetirla y verificarla." },
    ],
    recorrido: [
      {
        titulo: "La aplicación", formato: "pantalla",
        intro: "Tiene dos modos: uno por lotes que corre todo el análisis, y una interfaz de escritorio para revisar los resultados.",
        capturas: [
          { src: cl("interfaz"), titulo: "Inicio", texto: "Botones para generar el análisis y ver los resultados, y pestañas para cada parte del reporte." },
          { src: cl("interfaz-eda"), titulo: "Análisis exploratorio", texto: "Las distribuciones de las variables, dentro de la aplicación." },
          { src: cl("interfaz-metricas"), titulo: "Métricas", texto: "Exactitud, precisión, recall y F1 de los cinco modelos." },
          { src: cl("interfaz-tabla"), titulo: "Tabla comparativa", texto: "El resumen final con todos los modelos lado a lado." },
        ],
      },
      {
        titulo: "El reporte", formato: "grafica",
        capturas: [
          { src: cl("distribuciones"), titulo: "Distribución de variables", texto: "Clientes por día, valor promedio de la orden, horas de operación, empleados, inversión en marketing, tráfico de la zona e ingreso diario." },
          { src: cl("correlacion"), titulo: "Correlaciones", texto: "El número de clientes y el valor promedio de la orden son las variables más ligadas al ingreso." },
          { src: cl("matrices"), titulo: "Matrices de confusión", texto: "Dónde acierta y dónde se confunde cada modelo, clase por clase." },
          { src: cl("metricas"), titulo: "Comparación de métricas", texto: "Las cuatro métricas de los cinco modelos en barras. Las diferencias entre los mejores son pequeñas." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Comparación justa", texto: "Los cinco modelos usan la misma división de datos, la misma semilla y la misma validación cruzada. Así las diferencias se deben al algoritmo y no al azar." },
      { titulo: "Configuración en un archivo", texto: "Los hiperparámetros y rutas viven en un JSON. Se puede cambiar la búsqueda sin tocar el código." },
      { titulo: "Reproducible", texto: "Cada reporte guarda el hash SHA-256 del dataset y los metadatos de la ejecución, y los modelos quedan guardados para reutilizarlos." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/jhoncastro28/Machine-Learning-Algorithms", detalle: "Pipeline, interfaz y reportes" }],
  },
  {
    slug: "d-una", nombre: "D’una", categoria: "Prototipo móvil", anio: "2026", portada: "montanas", color: "#c9502b", imagen: "/img/d-una/portada.webp",
    vitrina: [du("bienvenida"), du("feed-del-creador"), du("detalle-del-evento")],
    resumen: "Aplicación para descubrir y publicar eventos culturales en Boyacá, con mapa, filtros y favoritos.",
    nota: "Fue un trabajo en conjunto con estudiantes de Diseño Gráfico de la Universidad de Boyacá. Ellos hicieron la identidad, los insumos y los mockups, y yo programé el prototipo a partir de sus diseños.",
    credito: { antes: "Si quieres ver más del trabajo del diseñador, está en su ", enlace: "Behance", url: "https://www.behance.net/bassdesigner" },
    aporte: "Programé el prototipo completo: las pantallas, la navegación, el registro por tipo de cuenta, el mapa del departamento, la publicación de eventos y el panel de administración.",
    rol: "Desarrollador del prototipo",
    stack: ["React Native", "Expo", "TypeScript", "React Navigation", "react-native-svg"],
    cifras: [
      { valor: "3", texto: "tipos de cuenta: público, creador y administrador" },
      { valor: "4", texto: "pasos en el registro de creadores" },
      { valor: "30+", texto: "pantallas y componentes" },
    ],
    pasos: [
      { titulo: "Cada quien elige cómo usarla", texto: "Quien solo quiere asistir se registra como público. Quien organiza eventos se registra como creador, en cuatro pasos: datos, tipos de evento, compromisos de seguridad y contacto." },
      { titulo: "El administrador aprueba", texto: "Las cuentas nuevas quedan en revisión. El administrador ve las solicitudes y las aprueba o rechaza." },
      { titulo: "El creador publica", texto: "Desde su feed, con el botón “+”, llena el formulario del evento: nombre, categoría, fecha, hora, lugar, municipio y descripción." },
      { titulo: "El público descubre", texto: "El feed muestra los eventos del municipio día por día, con un mapa. Cada evento tiene su detalle y se puede guardar con “Me interesa”." },
      { titulo: "Todo en el mapa", texto: "Un mapa reúne los eventos del departamento con un color por categoría." },
    ],
    recorrido: [
      {
        titulo: "Registro", formato: "movil",
        capturas: [
          { src: du("bienvenida"), titulo: "Bienvenida", texto: "La entrada a la app." },
          { src: du("tipo-de-cuenta"), titulo: "Tipo de cuenta", texto: "Público o creador." },
          { src: du("registro-publico-municipio"), titulo: "Municipio", texto: "Se elige sobre el mapa de Boyacá, dibujado en SVG." },
          { src: du("registro-en-revision"), titulo: "En revisión", texto: "La cuenta espera la aprobación del administrador." },
        ],
      },
      {
        titulo: "Registro de creadores", formato: "movil",
        capturas: [
          { src: du("creador-paso-1-datos"), titulo: "Paso 1", texto: "Datos, marca o proyecto, municipio y tipo de organizador." },
          { src: du("creador-paso-2-tipos-de-evento"), titulo: "Paso 2", texto: "Los tipos de evento que organiza." },
          { src: du("creador-paso-3-confianza"), titulo: "Paso 3", texto: "Normas de la comunidad y compromisos de seguridad." },
          { src: du("creador-paso-4-contacto"), titulo: "Paso 4", texto: "Los datos de contacto." },
        ],
      },
      {
        titulo: "Aprobar y publicar", formato: "movil",
        capturas: [
          { src: du("admin-solicitudes-pendientes"), titulo: "Solicitudes", texto: "El administrador ve las dos cuentas pendientes." },
          { src: du("admin-solicitudes-aprobadas"), titulo: "Aprobadas", texto: "Las mismas solicitudes, ya aprobadas." },
          { src: du("crear-evento-diligenciado"), titulo: "Crear evento", texto: "El creador llena el formulario." },
          { src: du("feed-con-el-evento-publicado"), titulo: "Publicado", texto: "“Noche de Música Andina” ya aparece en el feed el día elegido." },
        ],
      },
      {
        titulo: "Descubrir", formato: "movil",
        capturas: [
          { src: du("feed-del-creador"), titulo: "Feed", texto: "Días, mapa del municipio y eventos cercanos." },
          { src: du("detalle-del-evento"), titulo: "Detalle", texto: "Fecha, lugar, descripción e información adicional." },
          { src: du("me-interesa"), titulo: "Me interesa", texto: "El evento queda guardado en el perfil." },
          { src: du("mapa-de-eventos"), titulo: "Mapa", texto: "Todos los eventos de Boyacá, con color por categoría." },
          { src: du("perfil"), titulo: "Perfil", texto: "Eventos vistos, guardados y configuración." },
          { src: du("admin-eventos-publicados"), titulo: "Eventos publicados", texto: "El administrador también ve lo que se publica." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Del mockup al código", texto: "Partí de los diseños del equipo de Diseño Gráfico y los llevé a componentes reutilizables, respetando colores, tipografía e ilustraciones." },
      { titulo: "Navegación por rol", texto: "React Navigation decide qué ve cada persona según su tipo de cuenta. La sesión se mantiene al cerrar la app." },
      { titulo: "Mapa propio de Boyacá", texto: "El selector de municipio es un mapa del departamento dibujado con react-native-svg. Los eventos usan los mapas nativos del teléfono." },
      { titulo: "Sin servidor, a propósito", texto: "Como prototipo, guarda todo en el teléfono con AsyncStorage y arranca con eventos de ejemplo. Así se pudo probar el flujo completo antes de construir una API." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/jhoncastro28/D-una", detalle: "React Native, Expo y TypeScript" }],
  },
  {
    slug: "planificador", nombre: "Planificador de procesos", categoria: "Sistemas operativos", anio: "2025", portada: "procesos", color: "#4b3a63", imagen: "/img/planificador/portada.webp",
    resumen: "Simulador en tiempo real que compara los algoritmos FCFS, SJF y SRTF, con tiempos de espera y de retorno.",
    aporte: "Colaboré en el simulador, que permite ver cómo avanza cada proceso.",
    rol: "Desarrollador, en un equipo de tres",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    vitrina: [pl("en-marcha")],
    cifras: [
      { valor: "3", texto: "algoritmos: FCFS, SJF y SRTF, que es SJF con expropiación" },
      { valor: "17,2 → 6,2", texto: "espera promedio de FCFS contra SJF en una corrida con cinco procesos" },
    ],
    pasos: [
      { titulo: "Se crean los procesos", texto: "Uno por uno o cinco de golpe, con tiempos de llegada y de ráfaga aleatorios." },
      { titulo: "Se elige el modo", texto: "SJF puede correr con o sin expropiación. Con expropiación se convierte en SRTF." },
      { titulo: "Corren lado a lado", texto: "FCFS y SJF avanzan al mismo tiempo, con la velocidad que uno elija, y se pueden pausar o reiniciar." },
      { titulo: "Se comparan los tiempos", texto: "Al final se ve el tiempo de espera y de retorno de cada proceso y el promedio de cada algoritmo." },
    ],
    recorrido: [
      {
        titulo: "Una simulación completa", formato: "pantalla",
        capturas: [
          { src: pl("inicio"), titulo: "Inicio", texto: "Controles para agregar procesos, ajustar la velocidad y activar la expropiación en SJF." },
          { src: pl("en-marcha"), titulo: "En marcha", texto: "Cinco procesos con su llegada y su ráfaga. Cada algoritmo muestra el proceso en ejecución y su cola de listos." },
          { src: pl("resultados"), titulo: "Resultado", texto: "Con los mismos cinco procesos, SJF deja la espera promedio en 6,2 contra 17,2 de FCFS, y el retorno en 13,2 contra 24,2." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Algoritmos aparte", texto: "Cada algoritmo es una función pura, separada de la interfaz. Se pueden probar sin dibujar nada." },
      { titulo: "Estado en un hook", texto: "Un hook propio maneja el avance de la simulación, la pausa, el reinicio y la velocidad." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/jhoncastro28/process-scheduler-simulator", detalle: "React, TypeScript y Tailwind" }],
    demo: "https://planificador-procesos.jhonmancipe04.workers.dev",
  },
  {
    slug: "colas", nombre: "Teoría de colas", categoria: "Investigación de operaciones", anio: "2025", portada: "cola", color: "#e58aa0", imagen: "/img/colas/portada.webp",
    resumen: "Simulador de cuatro modelos de colas que contrasta lo simulado con las fórmulas teóricas.",
    aporte: "Colaboré en el simulador, que incluye una aplicación web con animaciones y gráficas.",
    rol: "Desarrollador, en equipo",
    stack: ["Python", "JavaScript", "Canvas", "Chart.js"],
    vitrina: [co("en-marcha")],
    cifras: [
      { valor: "4", texto: "modelos de colas: M/M/1, M/M/c, M/M/k/1 y M/M/k/c" },
      { valor: "2", texto: "versiones: una web sin instalación y scripts en Python" },
    ],
    pasos: [
      { titulo: "Se elige el modelo", texto: "M/M/1, M/M/c, M/M/k/1 o M/M/k/c: uno o varios servidores, con o sin límite de capacidad." },
      { titulo: "Se ponen los parámetros", texto: "Tasa de llegadas, tasa de servicio, servidores y capacidad. Un indicador avisa si el sistema es estable." },
      { titulo: "Se ve la cola en vivo", texto: "Los clientes llegan, esperan y salen en una animación, mientras las gráficas se actualizan." },
      { titulo: "Se compara con la teoría", texto: "Los resultados simulados se ponen al lado de los que dan las fórmulas, y se pueden exportar a JSON o HTML." },
    ],
    recorrido: [
      {
        titulo: "La aplicación web", formato: "pantalla",
        capturas: [
          { src: co("configuracion"), titulo: "Configuración", texto: "Modelo de cola, tasas de llegada y de servicio, servidores, horizonte y calentamiento. A un lado, el indicador de estabilidad." },
          { src: co("en-marcha"), titulo: "La cola en vivo", texto: "Los clientes llegan, esperan y pasan por el servidor mientras se actualizan las métricas y la evolución del sistema." },
          { src: co("resultados"), titulo: "Simulación contra teoría", texto: "Al terminar, cada métrica simulada aparece junto a la que dan las fórmulas, con su error. Desde aquí se exporta a JSON o HTML." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Dos versiones", texto: "Una aplicación web sin instalación, con Canvas y Chart.js, y scripts en Python con simulación por eventos discretos para un análisis más fino." },
      { titulo: "Probado", texto: "Los scripts de Python tienen pruebas unitarias y un periodo de calentamiento configurable para no sesgar los promedios." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/jdCarrillo15/Proyecto-IO-modelos-de-colas", detalle: "Aplicación web y scripts en Python" }],
    demo: "https://simulador-colas.jhonmancipe04.workers.dev",
  },
  {
    slug: "datos-sinteticos", nombre: "Datos sintéticos", categoria: "Redes generativas", anio: "2025", portada: "distribuciones", color: "#3f6f7d", imagen: "/img/datos-sinteticos/portada.webp",
    vitrina: [ds("evolucion")],
    resumen: "Generador de datos tabulares sintéticos con tres tipos de redes generativas antagónicas. Aprende de un CSV real y produce filas nuevas que se le parecen.",
    aporte: "Desarrollé el preprocesamiento, el entrenamiento que se puede reanudar y la comparación entre datos reales y generados.",
    rol: "Desarrollador",
    stack: ["Python", "TensorFlow", "Keras", "pandas", "YAML"],
    cifras: [
      { valor: "3", texto: "variantes de GAN: estándar, Wasserstein y condicional" },
      { valor: "4", texto: "dimensiones en la métrica propia CrC1RS" },
      { valor: "1 000", texto: "filas sintéticas generadas a partir de 240 reales" },
    ],
    pasos: [
      { titulo: "Se limpian los datos", texto: "El programa lee el CSV, escala las columnas numéricas, codifica las categóricas y separa datos de entrenamiento y validación." },
      { titulo: "Se arman las dos redes", texto: "Un generador que inventa filas y un discriminador que intenta distinguirlas de las reales. El tipo de GAN y su tamaño salen de un archivo YAML." },
      { titulo: "Compiten mientras entrenan", texto: "En cada época el generador mejora para engañar al discriminador. Se guardan las métricas, los modelos y el estado, por si hay que retomar." },
      { titulo: "Se generan filas nuevas", texto: "Con el generador entrenado se producen tantas filas como se pidan." },
      { titulo: "Se mide la calidad", texto: "Se comparan reales y sintéticos con MSE, distancia de Wasserstein, prueba KS, divergencia JS y la métrica CrC1RS." },
    ],
    recorrido: [
      {
        titulo: "En la terminal", formato: "pantalla",
        intro: "Se usa desde la terminal. Cada paso deja su registro y sus archivos.",
        capturas: [
          { src: ds("consola-carga"), titulo: "Carga y preparación", texto: "240 filas y 9 columnas. Preprocesamiento, división de los datos y creación de las dos redes." },
          { src: ds("consola-entrenamiento"), titulo: "Entrenamiento", texto: "Métricas por época, guardado de modelos y estado, y generación de 1 000 filas." },
          { src: ds("consola-evaluacion"), titulo: "Evaluación", texto: "Calidad calculada y lista de archivos generados." },
        ],
      },
      {
        titulo: "Los resultados", formato: "grafica",
        intro: "Al terminar, el programa deja estas gráficas junto al reporte.",
        capturas: [
          { src: ds("evolucion"), titulo: "Evolución del entrenamiento", texto: "Pérdidas del generador y del discriminador, puntajes real y falso, y la curva de CrC1RS." },
          { src: ds("distribuciones"), titulo: "Real contra sintético", texto: "Columna por columna, los datos reales en azul y los generados en naranja." },
        ],
      },
    ],
    tecnica: [
      { titulo: "Entrenamiento reanudable", texto: "Cada cierto número de épocas, definido en la configuración, se guardan los modelos y el estado del entrenamiento. Si se corta, se retoma desde ahí." },
      { titulo: "Métrica propia", texto: "CrC1RS combina correlación, consistencia, robustez y similitud en un solo puntaje, y se sigue durante el entrenamiento." },
      { titulo: "Configurable", texto: "Arquitectura, épocas y tasa de aprendizaje se cambian desde YAML. Hay una configuración rápida para probar y una completa." },
    ],
    enlaces: [{ texto: "Ver en GitHub", url: "https://github.com/jhoncastro28/Synthetic-Data-Generator", detalle: "TensorFlow y Keras" }],
  },
];
