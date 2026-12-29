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
  actualizado: "29 de diciembre de 2026",          // cámbialo cuando subas algo nuevo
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
  inicio: "2027-01-04",
  fin: "2027-02-05",
  // Frases del letrero que corre arriba. Agrega o quita las que quieras.
  novedades: [
    "¡¡NUEVO!! Centro de práctica: reto diario, ejercicios infinitos y laboratorios",
    "Empezamos juntos el lunes 4 de enero, desde las bases",
    "El curso es 100 % gratuito",
    "Cada semana: una cápsula de video y dos encuentros en vivo por Discord",
    "El Discord ya está abierto: únete a Economichi y marca Mathconomía",
  ],
};

const FASES = [
  {
    id: "bases",
    nombre: "Semana 1 · Bases",
    fechas: "4 – 8 de enero",
    descripcion: "Todos empezamos aquí: un repaso ágil del M1 y el M2 con guía diaria, reto del día y ejercicios sin límite. Si el diagnóstico te sale muy bien, puedes sumarte el 11 de enero, directamente en el M3.",
  },
  {
    id: "nucleo",
    nombre: "Semanas 2 a 5 · Núcleo",
    fechas: "11 de enero – 5 de febrero",
    descripcion: "Todo lo que piden Matemáticas I y II de CAF, de la derivada a la integral, con repaso final. Sin actividad el viernes 22 de enero (feriado).",
  },
  {
    id: "extra",
    nombre: "Optativos",
    fechas: "a tu ritmo",
    descripcion: "Temas de Matemáticas III de CAF, para quien quiera ir más lejos. No hacen falta para Mat. I y II.",
  },
];

const MODULOS = [
  {
    id: "diagnostico", fase: "bases", codigo: "D", titulo: "Diagnóstico y bienvenida",
    fechas: "antes del 4 ene", desde: "2026-12-29", hasta: "2027-01-04", horas: 1,
    contenidos: "Evaluación de entrada en línea y bienvenida en Discord. Hazlo cuando quieras antes del lunes 4.",
    aplicacion: "Identificar tu punto de partida.",
    chiang: "—", caf: "Crear tu cuenta y matricularte en Mat. I y II",
    material: [{ titulo: "Diagnóstico de entrada", url: "diagnostico.html", tipo: "ejercicios" }],
  },
  {
    id: "m1", fase: "bases", codigo: "M1", titulo: "Fundamentos",
    fechas: "4 – 7 ene", desde: "2027-01-04", hasta: "2027-01-06", horas: 5, practica: ["M1"],
    contenidos: "Aritmética, fracciones, porcentajes, potencias y exponentes, radicales, álgebra, factorización, ecuaciones, inecuaciones y sistemas. Se practica en el Centro de práctica.",
    aplicacion: "Repaso general de matemáticas (sin aplicaciones económicas).",
    chiang: "Cap. 1–2", caf: "Prerrequisito (no forma parte de CAF)",
    material: [{ titulo: "Ejercicios y banco en el Centro de práctica", url: "practica.html", tipo: "ejercicios", nuevo: true }],
  },
  {
    id: "m2", fase: "bases", codigo: "M2", titulo: "Funciones y geometría analítica",
    fechas: "7 – 8 ene", desde: "2027-01-07", hasta: "2027-01-08", horas: 5, practica: ["M2"],
    contenidos: "Recta y pendiente, parábola, funciones lineales, cuadráticas, exponenciales y logarítmicas, inversa y composición.",
    aplicacion: "Oferta y demanda, equilibrio de mercado, funciones de costo e ingreso.",
    chiang: "Cap. 2–3 y 10", caf: "Mat. I · Unidad 1",
    material: [{ titulo: "Ejercicios y banco en el Centro de práctica", url: "practica.html", tipo: "ejercicios", nuevo: true }],
  },
  {
    id: "m3", fase: "nucleo", codigo: "M3", titulo: "Cálculo diferencial de una variable",
    fechas: "11 – 15 ene", desde: "2027-01-11", hasta: "2027-01-15", horas: 9, practica: ["M3"],
    contenidos: "Límites y continuidad, derivada, reglas de derivación, regla de la cadena, derivadas de orden superior, máximos y mínimos, concavidad.",
    aplicacion: "Costo e ingreso marginal, elasticidad, maximización del beneficio.",
    chiang: "Cap. 6, 7 y 9", caf: "Mat. I · Unidades 2 y 3",
    material: [{ titulo: "Ejercicios y banco en el Centro de práctica", url: "practica.html", tipo: "ejercicios", nuevo: true }],
  },
  {
    id: "m5", fase: "nucleo", codigo: "M5", titulo: "Cálculo de varias variables",
    fechas: "18 – 21 ene", desde: "2027-01-18", hasta: "2027-01-21", horas: 9,
    contenidos: "Mini-repaso de determinantes de 2×2. Derivadas parciales, diferencial total, función implícita, funciones homogéneas, optimización libre y con restricciones (Lagrange), hessiana.",
    aplicacion: "Funciones Cobb-Douglas, elección del consumidor, minimización de costos.",
    chiang: "Cap. 7–8, 11–12", caf: "Mat. II · Unidades 1 a 3",
    material: [],
  },
  {
    id: "m6", fase: "nucleo", codigo: "M6", titulo: "Programación lineal",
    fechas: "25 – 27 ene", desde: "2027-01-25", hasta: "2027-01-27", horas: 5,
    contenidos: "Planteamiento, método gráfico, método símplex, dualidad, uso de Solver de Excel.",
    aplicacion: "Mezcla de producción, problema de la dieta, transporte.",
    chiang: "Material propio", caf: "Mat. II · Unidad 4",
    material: [],
  },
  {
    id: "m7", fase: "nucleo", codigo: "M7", titulo: "Cálculo integral",
    fechas: "28 ene – 1 feb", desde: "2027-01-28", hasta: "2027-02-01", horas: 5,
    contenidos: "Integral indefinida y definida, sustitución, integración por partes, áreas.",
    aplicacion: "Excedente del consumidor y del productor, valor presente en tiempo continuo.",
    chiang: "Cap. 14", caf: "Mat. I · Unidad 4",
    material: [],
  },
  {
    id: "cierre", fase: "nucleo", codigo: "C", titulo: "Repaso de Mat. I y II y cierre",
    fechas: "2 – 5 feb", desde: "2027-02-02", hasta: "2027-02-05", horas: 5,
    contenidos: "Repaso para las evaluaciones de CAF (2 – 4 feb). Viernes 5: examen final en línea y entrega opcional del mini-proyecto.",
    aplicacion: "Medir tu avance desde el diagnóstico.",
    chiang: "—", caf: "Repaso para las evaluaciones de Mat. I y II",
    material: [],
  },
  {
    id: "m4", fase: "extra", codigo: "M4", titulo: "Álgebra matricial", optativo: true,
    fechas: "a tu ritmo", desde: "2027-01-11", hasta: "2027-02-05", horas: 7,
    contenidos: "Vectores, matrices, determinantes, matriz inversa, regla de Cramer, rango.",
    aplicacion: "Modelo insumo-producto de Leontief, equilibrio de varios mercados.",
    chiang: "Cap. 4–5", caf: "Mat. III · Unidad 1 e inicio de la 2 (opcional)",
    material: [],
  },
  {
    id: "m8", fase: "extra", codigo: "M8", titulo: "Análisis dinámico", optativo: true,
    fechas: "a tu ritmo", desde: "2027-01-11", hasta: "2027-02-05", horas: 4,
    contenidos: "Ecuaciones diferenciales y en diferencias de primer orden, estabilidad.",
    aplicacion: "Modelo de Solow, modelo de la telaraña, ajuste de precios.",
    chiang: "Cap. 15 y 17", caf: "Mat. III · Unidades 2 a 4 (opcional)",
    material: [],
  },
];

// Guía del día (se muestra en practica.html). Una entrada por día hábil.
// "temas" son los códigos de ejercicios.js: jer fra por pot rad fac ecu ine sis | rec par exp fun | lim der
const GUIAS = [
  { fecha: "2027-01-04", dia: "Lun 4", titulo: "Aritmética, fracciones y porcentajes", temas: ["jer", "fra", "por"],
    pasos: ["Haz el <a href=\"diagnostico.html\">diagnóstico</a> si aún no lo hiciste (30 min).", "Juega el <a href=\"#lab-fracciones\">chocolate de las fracciones</a> hasta sumar tres.", "Gana la medalla 🥉 en los tres temas de hoy.", "Cierra con el <a href=\"#reto\">reto del día</a> y comparte tu resultado en Discord."] },
  { fecha: "2027-01-05", dia: "Mar 5", titulo: "Potencias, exponentes y radicales", temas: ["pot", "rad"],
    pasos: ["Lee el repaso de exponentes del Chiang (cap. 2).", "Gana 🥉 y 🥈 en los dos temas de hoy.", "Resuelve cuatro casos del <a href=\"#detective\">detective de errores</a>.", "Cierra con el <a href=\"#reto\">reto del día</a>."] },
  { fecha: "2027-01-06", dia: "Mié 6", titulo: "Factorización y ecuaciones", temas: ["fac", "ecu"],
    pasos: ["Resuelve tres ecuaciones en la <a href=\"#lab-balanza\">balanza</a>.", "Gana 🥉 y 🥈 en los dos temas de hoy.", "Cierra con el <a href=\"#reto\">reto del día</a>."] },
  { fecha: "2027-01-07", dia: "Jue 7", titulo: "Inecuaciones, sistemas y la recta", temas: ["ine", "sis", "rec"],
    pasos: ["Cumple tres misiones del <a href=\"#lab-recta\">cazador de rectas</a>.", "Gana la medalla 🥉 en los tres temas de hoy.", "CAF Matemáticas I: empieza la Unidad 1.", "Cierra con el <a href=\"#reto\">reto del día</a>."] },
  { fecha: "2027-01-08", dia: "Vie 8", titulo: "Parábolas, exponenciales y logaritmos", temas: ["par", "exp", "fun"],
    pasos: ["Cumple tres misiones del <a href=\"#lab-parabola\">constructor de parábolas</a>.", "Gana la medalla 🥉 en los tres temas de hoy.", "Resuelve la hoja 1 del <a href=\"#banco\">banco de ejercicios</a> de M1 y de M2.", "Cierra con el <a href=\"#reto\">reto del día</a>."] },
];
