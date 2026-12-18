/*
  CONTENIDO DEL SITIO
  ====================
  Este es el único archivo que necesitas editar para cambiar el nombre,
  el enlace de Discord o subir material nuevo.

  Para agregar material a un módulo:
    1. En Google Drive, comparte la carpeta o el archivo como "Cualquier persona con el enlace" y copia el enlace.
    2. Agrega una línea en la lista "material" de ese módulo, por ejemplo:
         { titulo: "Carpeta del Módulo 1", url: "https://drive.google.com/drive/folders/...", tipo: "enlace" },
       Tipos disponibles: "pdf", "video", "ejercicios", "enlace"
       Agrega  nuevo: true  para que salga la etiqueta parpadeante NEW!
    3. Guarda los cambios (commit). La página se actualiza sola en uno o dos minutos.
*/

const SITIO = {
  nombre: "Mathconomía",
  nombreCorto: "MathEco",
  lema: "Curso de verano gratuito de Matemáticas para Economía · MathEco · Bolivia",
  actualizado: "18 de diciembre de 2026",          // cámbialo cuando subas algo nuevo
  discord: "https://discord.gg/23PPE3auGG",       // invitación permanente al servidor Economichi
  discordAbre: "2026-12-17",                     // antes de esta fecha los botones dicen "abre el 18 de dic"
  // Casilla "Avísame el 18": se llena con lo que entrega el script formulario/crear_preaviso.gs
  preaviso: {
    envio: "https://docs.google.com/forms/d/e/1FAIpQLSc3QBxUYPjY173WsLdMsvwZptqLP_bTNcyjn5nRuxApESciag/formResponse",
    campos: { correo: "entry.270129940", whatsapp: "entry.82943462", ciudad: "entry.80925578", ref: "entry.834676730" },
  },
  // Diagnóstico de entrada (diagnostico.html): se llena con lo que entrega el script formulario/crear_registro_diagnostico.gs
  diagnostico: {
    envio: "https://docs.google.com/forms/d/e/1FAIpQLSf3ZQp9stXdOwhqu2EVE63A9zgjfwNlYID-hGpYhaSSsgfY1A/formResponse",
    campos: { nombre: "entry.1464958408", discord: "entry.1427102447", correo: "entry.811608733", puntaje: "entry.666805301", modulos: "entry.238665657", respuestas: "entry.1145951695" },
    umbralDirectoM3: 4,                          // puntos en M1+M2 (de 6) para sugerir empezar en el M3
  },
  // Clase en vivo (clase.html): una entrada por clase; pdf = diapositivas exportadas en PDF dentro de material/
  clases: [
    { id: "m1-s1", modulo: "m1", titulo: "M1 · Sesión 1 · Aritmética, fracciones y porcentajes", fecha: "18 dic", pdf: "material/m1/m1_s1_diapositivas.pdf" },
  ],
  // Subida automática del PDF anotado a Drive: URL /exec de formulario/subir_material_clases.gs
  subida: { url: "https://script.google.com/macros/s/AKfycbyL2is3aACYzoZr0loJfIKNApAV3RxO49nOM5YwUs5mkfLUzE-3R0tAwK7Y0P62rtLuiA/exec" },
  inicio: "2026-12-18",
  fin: "2027-02-05",
  // Frases del letrero que corre arriba. Agrega o quita las que quieras.
  novedades: [
    "¡¡NUEVO!! El curso es 100 % gratuito",
    "¡¡HOY EMPEZAMOS!! Viernes 18 de diciembre: diagnóstico y primera clase en vivo por Discord",
    "El Discord ya está abierto: únete a Economichi y marca Mathconomía",
    "Clases del M1 en el canal de voz 🎥 Clase en vivo del Discord · la hora sale en #anuncios",
    "Sala de estudio en Discord abierta todos los días, de lunes a viernes",
    "Banco de ejercicios nuevo cada viernes",
  ],
};

const FASES = [
  {
    id: "nivelacion",
    nombre: "Fase 1 · Nivelación",
    fechas: "18 – 31 de diciembre",
    descripcion: "Repaso de fundamentos, sin actividad el 25 de diciembre. El M1 incluye clases en vivo por Discord (grabadas). Si apruebas el diagnóstico puedes empezar directamente en el Módulo 3.",
  },
  {
    id: "intensiva",
    nombre: "Fase 2 · Núcleo",
    fechas: "4 de enero – 5 de febrero",
    descripcion: "Un módulo por semana, de cálculo diferencial a cálculo integral. La última semana (M8, análisis dinámico) es optativa. Sin actividad el viernes 22 de enero (feriado).",
  },
];

const MODULOS = [
  {
    id: "diagnostico", fase: "nivelacion", codigo: "D", titulo: "Diagnóstico y bienvenida",
    fechas: "vie 18 dic", desde: "2026-12-18", hasta: "2026-12-18", horas: 1,
    contenidos: "Evaluación de entrada en línea, bienvenida en Discord y primera clase en vivo por Discord.",
    aplicacion: "Identificar tu punto de partida.",
    chiang: "—", caf: "Crear tu cuenta y matricularte en Mat. I",
    material: [],
  },
  {
    id: "m1", fase: "nivelacion", codigo: "M1", titulo: "Fundamentos",
    fechas: "18 – 24 dic", desde: "2026-12-18", hasta: "2026-12-24", horas: 7,
    contenidos: "Clases en vivo por Discord (canal de voz «🎥 Clase en vivo», grabadas), 1 h diaria (18, 21, 22, 23 y 24 de diciembre). Aritmética, fracciones, porcentajes, potencias y exponentes, radicales, álgebra, factorización, ecuaciones, inecuaciones y sistemas.",
    aplicacion: "Repaso general de matemáticas (sin aplicaciones económicas).",
    chiang: "Cap. 1–2", caf: "Prerrequisito (no forma parte de CAF)",
    material: [],
  },
  {
    id: "m2", fase: "nivelacion", codigo: "M2", titulo: "Funciones y geometría analítica",
    fechas: "28 – 31 dic", desde: "2026-12-28", hasta: "2026-12-31", horas: 7,
    contenidos: "Recta y pendiente, parábola, funciones lineales, cuadráticas, exponenciales y logarítmicas, inversa y composición.",
    aplicacion: "Oferta y demanda, equilibrio de mercado, funciones de costo e ingreso.",
    chiang: "Cap. 2–3 y 10", caf: "Mat. I · Unidad 1",
    material: [],
  },
  {
    id: "m3", fase: "intensiva", codigo: "M3", titulo: "Cálculo diferencial de una variable",
    fechas: "4 – 8 ene", desde: "2027-01-04", hasta: "2027-01-08", horas: 9,
    contenidos: "Límites y continuidad, derivada, reglas de derivación, regla de la cadena, derivadas de orden superior, máximos y mínimos, concavidad.",
    aplicacion: "Costo e ingreso marginal, elasticidad, maximización del beneficio.",
    chiang: "Cap. 6, 7 y 9", caf: "Mat. I · Unidades 2 y 3",
    material: [],
  },
  {
    id: "m4", fase: "intensiva", codigo: "M4", titulo: "Álgebra matricial",
    fechas: "11 – 15 ene", desde: "2027-01-11", hasta: "2027-01-15", horas: 7,
    contenidos: "Vectores, matrices, determinantes, matriz inversa, regla de Cramer, rango.",
    aplicacion: "Modelo insumo-producto de Leontief, equilibrio de varios mercados.",
    chiang: "Cap. 4–5", caf: "Mat. III · Unidad 1 e inicio de la 2 (opcional)",
    material: [],
  },
  {
    id: "m5", fase: "intensiva", codigo: "M5", titulo: "Cálculo de varias variables",
    fechas: "18 – 21 ene", desde: "2027-01-18", hasta: "2027-01-21", horas: 9,
    contenidos: "Derivadas parciales, diferencial total, función implícita, funciones homogéneas, optimización libre y con restricciones (Lagrange), hessiana.",
    aplicacion: "Funciones Cobb-Douglas, elección del consumidor, minimización de costos.",
    chiang: "Cap. 7–8, 11–12", caf: "Mat. II · Unidades 1 a 3",
    material: [],
  },
  {
    id: "m6", fase: "intensiva", codigo: "M6", titulo: "Programación lineal",
    fechas: "25 – 27 ene", desde: "2027-01-25", hasta: "2027-01-27", horas: 5,
    contenidos: "Planteamiento, método gráfico, método símplex, dualidad, uso de Solver de Excel.",
    aplicacion: "Mezcla de producción, problema de la dieta, transporte.",
    chiang: "Material propio", caf: "Mat. II · Unidad 4",
    material: [],
  },
  {
    id: "m7", fase: "intensiva", codigo: "M7", titulo: "Cálculo integral",
    fechas: "28 ene – 1 feb", desde: "2027-01-28", hasta: "2027-02-01", horas: 5,
    contenidos: "Integral indefinida y definida, sustitución, integración por partes, áreas.",
    aplicacion: "Excedente del consumidor y del productor, valor presente en tiempo continuo.",
    chiang: "Cap. 14", caf: "Mat. I · Unidad 4",
    material: [],
  },
  {
    id: "m8", fase: "intensiva", codigo: "M8", titulo: "Análisis dinámico", optativo: true,
    fechas: "2 – 4 feb", desde: "2027-02-02", hasta: "2027-02-04", horas: 4,
    contenidos: "Ecuaciones diferenciales y en diferencias de primer orden, estabilidad.",
    aplicacion: "Modelo de Solow, modelo de la telaraña, ajuste de precios.",
    chiang: "Cap. 15 y 17", caf: "Mat. III · Unidades 2 a 4 (opcional)",
    material: [],
  },
  {
    id: "cierre", fase: "intensiva", codigo: "C", titulo: "Cierre",
    fechas: "vie 5 feb", desde: "2027-02-05", hasta: "2027-02-05", horas: 2,
    contenidos: "Examen final en línea y entrega opcional del mini-proyecto.",
    aplicacion: "Medir tu avance desde el diagnóstico.",
    chiang: "—", caf: "Repaso para las evaluaciones de Mat. I y II",
    material: [],
  },
];
