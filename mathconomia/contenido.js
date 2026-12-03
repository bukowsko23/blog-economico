/*
  CONTENIDO DEL SITIO
  ====================
  Este es el único archivo que necesitas editar para cambiar el nombre,
  el enlace de Discord o subir material nuevo.

  Para agregar material a un módulo:
    1. Sube el archivo (PDF, etc.) a la carpeta material/<módulo>/  (por ejemplo material/m1/)
    2. Agrega una línea en la lista "material" de ese módulo, por ejemplo:
         { titulo: "Cuadernillo M1", url: "material/m1/cuadernillo.pdf", tipo: "pdf" },
       Tipos disponibles: "pdf", "video", "ejercicios", "enlace"
       Agrega  nuevo: true  para que salga la etiqueta parpadeante NEW!
    3. Guarda los cambios (commit). La página se actualiza sola en uno o dos minutos.
*/

const SITIO = {
  nombre: "Mathconomía",
  nombreCorto: "MathEco",
  lema: "Curso de verano gratuito de Matemáticas para Economía · MathEco · Bolivia",
  actualizado: "3 de diciembre de 2026",          // cámbialo cuando subas algo nuevo
  discord: "https://discord.gg/TU-INVITACION",   // reemplazar con la invitación real
  inicio: "2026-12-21",
  fin: "2027-02-06",
  // Frases del letrero que corre arriba. Agrega o quita las que quieras.
  novedades: [
    "¡¡NUEVO!! El curso es 100 % gratuito y a tu ritmo",
    "Empezamos el 21 de diciembre con el diagnóstico",
    "Únete al Discord para recibir los avisos de material nuevo",
    "Crea tu cuenta en CAF y matricúlate en Matemáticas I",
  ],
};

const FASES = [
  {
    id: "nivelacion",
    nombre: "Fase 1 · Nivelación",
    fechas: "21 de diciembre – 3 de enero",
    descripcion: "Repaso de fundamentos a tu ritmo, compatible con las fiestas. Si apruebas el diagnóstico puedes empezar directamente en el Módulo 3.",
  },
  {
    id: "intensiva",
    nombre: "Fase 2 · Núcleo",
    fechas: "4 de enero – 6 de febrero",
    descripcion: "Un módulo por semana, de cálculo diferencial a análisis dinámico.",
  },
];

const MODULOS = [
  {
    id: "diagnostico", fase: "nivelacion", codigo: "D", titulo: "Diagnóstico y bienvenida",
    fechas: "21 dic", desde: "2026-12-21", hasta: "2026-12-21", horas: 1,
    contenidos: "Evaluación de entrada en línea y guía para empezar.",
    aplicacion: "Identificar tu punto de partida.",
    chiang: "—", caf: "Crear cuenta en CAF y matricularte en Matemáticas I",
    material: [],
  },
  {
    id: "m1", fase: "nivelacion", codigo: "M1", titulo: "Fundamentos",
    fechas: "21 – 27 dic", desde: "2026-12-21", hasta: "2026-12-27", horas: 7,
    contenidos: "Aritmética, fracciones, porcentajes, potencias y exponentes, radicales, álgebra, factorización, ecuaciones, inecuaciones y sistemas.",
    aplicacion: "Interés simple y compuesto, tasas de crecimiento, punto de equilibrio.",
    chiang: "Cap. 1–2", caf: "Matemáticas I",
    material: [],
  },
  {
    id: "m2", fase: "nivelacion", codigo: "M2", titulo: "Funciones y geometría analítica",
    fechas: "28 dic – 3 ene", desde: "2026-12-28", hasta: "2027-01-03", horas: 7,
    contenidos: "Recta y pendiente, parábola, funciones lineales, cuadráticas, exponenciales y logarítmicas, inversa y composición.",
    aplicacion: "Oferta y demanda, equilibrio de mercado, funciones de costo e ingreso.",
    chiang: "Cap. 2–3 y 10", caf: "Matemáticas I",
    material: [],
  },
  {
    id: "m3", fase: "intensiva", codigo: "M3", titulo: "Cálculo diferencial de una variable",
    fechas: "4 – 8 ene", desde: "2027-01-04", hasta: "2027-01-08", horas: 9,
    contenidos: "Límites y continuidad, derivada, reglas de derivación, regla de la cadena, derivadas de orden superior, máximos y mínimos, concavidad.",
    aplicacion: "Costo e ingreso marginal, elasticidad, maximización del beneficio.",
    chiang: "Cap. 6, 7 y 9", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "m4", fase: "intensiva", codigo: "M4", titulo: "Álgebra matricial",
    fechas: "11 – 15 ene", desde: "2027-01-11", hasta: "2027-01-15", horas: 7,
    contenidos: "Vectores, matrices, determinantes, matriz inversa, regla de Cramer, rango.",
    aplicacion: "Modelo insumo-producto de Leontief, equilibrio de varios mercados.",
    chiang: "Cap. 4–5", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "m5", fase: "intensiva", codigo: "M5", titulo: "Cálculo de varias variables",
    fechas: "18 – 22 ene", desde: "2027-01-18", hasta: "2027-01-22", horas: 9,
    contenidos: "Derivadas parciales, diferencial total, función implícita, funciones homogéneas, optimización libre y con restricciones (Lagrange), hessiana.",
    aplicacion: "Funciones Cobb-Douglas, elección del consumidor, minimización de costos.",
    chiang: "Cap. 7–8, 11–12", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "m6", fase: "intensiva", codigo: "M6", titulo: "Programación lineal",
    fechas: "25 – 29 ene", desde: "2027-01-25", hasta: "2027-01-29", horas: 5,
    contenidos: "Planteamiento, método gráfico, método símplex, dualidad, uso de Solver de Excel.",
    aplicacion: "Mezcla de producción, problema de la dieta, transporte.",
    chiang: "Material propio", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "m7", fase: "intensiva", codigo: "M7", titulo: "Cálculo integral",
    fechas: "25 ene – 3 feb", desde: "2027-01-25", hasta: "2027-02-03", horas: 5,
    contenidos: "Integral indefinida y definida, sustitución, integración por partes, áreas.",
    aplicacion: "Excedente del consumidor y del productor, valor presente en tiempo continuo.",
    chiang: "Cap. 14", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "m8", fase: "intensiva", codigo: "M8", titulo: "Análisis dinámico",
    fechas: "1 – 5 feb", desde: "2027-02-01", hasta: "2027-02-05", horas: 4,
    contenidos: "Ecuaciones diferenciales y en diferencias de primer orden, estabilidad.",
    aplicacion: "Modelo de Solow, modelo de la telaraña, ajuste de precios.",
    chiang: "Cap. 15 y 17", caf: "Matemáticas II y III",
    material: [],
  },
  {
    id: "cierre", fase: "intensiva", codigo: "C", titulo: "Cierre",
    fechas: "6 feb", desde: "2027-02-06", hasta: "2027-02-06", horas: 2,
    contenidos: "Evaluación final de salida y repaso para rendir las evaluaciones de CAF.",
    aplicacion: "Medir tu avance desde el diagnóstico.",
    chiang: "—", caf: "Evaluaciones finales de CAF",
    material: [],
  },
];
