// Preguntas del diagnóstico de entrada (Chiang y Wainwright, 4.ª ed.).
// correcta = posición de la opción correcta, contando desde 0.
const DIAGNOSTICO = [
  {
    "id": "M1",
    "titulo": "M1 · Fundamentos",
    "descripcion": "Repaso general: fracciones, álgebra, factorización y sistemas de ecuaciones (Chiang, cap. 1–2).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "Calcula 3/4 + 2/3.",
        "opciones": [
          "5/7",
          "17/12",
          "5/12",
          "6/12"
        ],
        "correcta": 1,
        "explicacion": "Común denominador 12: 9/12 + 8/12 = 17/12."
      },
      {
        "nivel": "Intermedia",
        "texto": "Factoriza x² − 5x + 6.",
        "opciones": [
          "(x + 2)(x + 3)",
          "(x − 1)(x − 6)",
          "(x − 2)(x − 3)",
          "(x + 1)(x − 6)"
        ],
        "correcta": 2,
        "explicacion": "Buscamos dos números que sumen −5 y multipliquen 6: −2 y −3."
      },
      {
        "nivel": "Avanzada",
        "texto": "Resuelve el sistema: 2x + y = 7 y x − y = 2.",
        "opciones": [
          "x = 1, y = 5",
          "x = 3, y = 1",
          "x = 2, y = 3",
          "x = 3, y = −1"
        ],
        "correcta": 1,
        "explicacion": "Sumando ambas ecuaciones: 3x = 9 → x = 3; luego y = 7 − 6 = 1."
      }
    ]
  },
  {
    "id": "M2",
    "titulo": "M2 · Funciones y geometría analítica",
    "descripcion": "Rectas, funciones, inversa, desigualdades y valor absoluto (Chiang, cap. 2–3 y 10).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "¿Cuál es la pendiente de la recta que pasa por (1, 2) y (3, 8)?",
        "opciones": [
          "2",
          "6",
          "1/3",
          "3"
        ],
        "correcta": 3,
        "explicacion": "m = (8 − 2)/(3 − 1) = 6/2 = 3."
      },
      {
        "nivel": "Intermedia",
        "texto": "¿Cuál es la función inversa de f(x) = 2x + 4?",
        "opciones": [
          "f⁻¹(x) = (x − 4)/2",
          "f⁻¹(x) = 2x − 4",
          "f⁻¹(x) = 1/(2x + 4)",
          "f⁻¹(x) = x/2 + 4"
        ],
        "correcta": 0,
        "explicacion": "y = 2x + 4 → x = (y − 4)/2; se intercambian las letras."
      },
      {
        "nivel": "Avanzada",
        "texto": "¿Qué conjunto resuelve |x − 3| < 2?",
        "opciones": [
          "x < 5",
          "1 < x < 5",
          "x < 1 o x > 5",
          "−5 < x < 5"
        ],
        "correcta": 1,
        "explicacion": "|x − 3| < 2 ⇔ −2 < x − 3 < 2 ⇔ 1 < x < 5."
      }
    ]
  },
  {
    "id": "M3",
    "titulo": "M3 · Cálculo diferencial de una variable",
    "descripcion": "Derivadas, regla de la cadena y optimización (Chiang, cap. 6, 7 y 9).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "Si f(x) = 3x² + 5x, ¿cuánto vale f′(x)?",
        "opciones": [
          "3x + 5",
          "6x² + 5",
          "6x + 5",
          "6x"
        ],
        "correcta": 2,
        "explicacion": "Regla de la potencia: (3x²)′ = 6x y (5x)′ = 5."
      },
      {
        "nivel": "Intermedia",
        "texto": "¿Cuál es la derivada de (2x + 1)³?",
        "opciones": [
          "3(2x + 1)²",
          "6(2x + 1)²",
          "6(2x + 1)³",
          "(2x + 1)²"
        ],
        "correcta": 1,
        "explicacion": "Regla de la cadena: 3(2x + 1)² · 2 = 6(2x + 1)²."
      },
      {
        "nivel": "Avanzada",
        "texto": "El costo total es C(Q) = Q² + 100. ¿Con qué Q se minimiza el costo medio?",
        "opciones": [
          "Q = 5",
          "Q = 50",
          "Q = 100",
          "Q = 10"
        ],
        "correcta": 3,
        "explicacion": "CMe = Q + 100/Q; CMe′ = 1 − 100/Q² = 0 → Q = 10 (y CMe″ > 0, es mínimo)."
      }
    ]
  },
  {
    "id": "M4",
    "titulo": "M4 · Álgebra matricial",
    "descripcion": "Determinantes, inversa y valores propios (Chiang, cap. 4–5).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "¿Cuál es el determinante de la matriz [[1, 2], [3, 4]]?",
        "opciones": [
          "−2",
          "2",
          "10",
          "−10"
        ],
        "correcta": 0,
        "explicacion": "1·4 − 2·3 = 4 − 6 = −2."
      },
      {
        "nivel": "Intermedia",
        "texto": "¿Cuál es la inversa de A = [[2, 1], [1, 1]]?",
        "opciones": [
          "[[1, 1], [1, 2]]",
          "[[1, −1], [−1, 2]]",
          "[[−1, 1], [1, −2]]",
          "No tiene inversa"
        ],
        "correcta": 1,
        "explicacion": "det A = 1. A⁻¹ = (1/1)·[[1, −1], [−1, 2]]. Comprueba: A·A⁻¹ = I."
      },
      {
        "nivel": "Avanzada",
        "texto": "¿Cuáles son los valores propios de [[4, 1], [2, 3]]?",
        "opciones": [
          "4 y 3",
          "1 y 6",
          "2 y 5",
          "−2 y −5"
        ],
        "correcta": 2,
        "explicacion": "λ² − (traza)λ + det = λ² − 7λ + 10 = (λ − 2)(λ − 5) = 0."
      }
    ]
  },
  {
    "id": "M5",
    "titulo": "M5 · Cálculo de varias variables",
    "descripcion": "Derivadas parciales, homogeneidad y Lagrange (Chiang, cap. 7–8, 11–12).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "Si f(x, y) = x²y + 3y, ¿cuánto vale ∂f/∂x?",
        "opciones": [
          "2xy",
          "2xy + 3",
          "x² + 3",
          "2x"
        ],
        "correcta": 0,
        "explicacion": "Se deriva respecto a x tratando y como constante: 2xy (el término 3y es constante)."
      },
      {
        "nivel": "Intermedia",
        "texto": "La función Q = 5K^0,4 · L^0,5 es homogénea de grado…",
        "opciones": [
          "0,9: rendimientos crecientes",
          "1: rendimientos constantes",
          "0,9: rendimientos decrecientes",
          "0,2: rendimientos decrecientes"
        ],
        "correcta": 2,
        "explicacion": "Grado = 0,4 + 0,5 = 0,9 < 1 → rendimientos decrecientes a escala."
      },
      {
        "nivel": "Avanzada",
        "texto": "Maximiza U = xy sujeto a 2x + 4y = 40. ¿Cuál es la canasta óptima?",
        "opciones": [
          "x = 5, y = 10",
          "x = 10, y = 5",
          "x = 20, y = 0",
          "x = 8, y = 6"
        ],
        "correcta": 1,
        "explicacion": "Lagrange: y = 2λ, x = 4λ → x = 2y; 2(2y) + 4y = 40 → y = 5, x = 10."
      }
    ]
  },
  {
    "id": "M6",
    "titulo": "M6 · Programación lineal",
    "descripcion": "Método gráfico, vértices e interpretación de multiplicadores.",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "En un problema de programación lineal con solución óptima, esta siempre se alcanza en…",
        "opciones": [
          "el centro de la región factible",
          "el origen",
          "un vértice de la región factible",
          "fuera de la región factible"
        ],
        "correcta": 2,
        "explicacion": "Teorema fundamental de la PL: si hay óptimo, hay uno en un vértice (punto extremo)."
      },
      {
        "nivel": "Intermedia",
        "texto": "Maximiza Z = 3x + 2y sujeto a x + y ≤ 4, x ≤ 3, x ≥ 0, y ≥ 0. ¿Cuál es el valor máximo?",
        "opciones": [
          "8",
          "9",
          "12",
          "11"
        ],
        "correcta": 3,
        "explicacion": "Vértices: (0,0)→0, (3,0)→9, (3,1)→11, (0,4)→8. Máximo: 11 en (3, 1)."
      },
      {
        "nivel": "Avanzada",
        "texto": "Al maximizar la utilidad con una restricción de presupuesto se obtiene λ* = 5. ¿Qué significa?",
        "opciones": [
          "La utilidad máxima es 5",
          "Si el ingreso sube 1 Bs, la utilidad máxima sube aprox. 5",
          "El precio del bien x es 5",
          "Se deben comprar 5 unidades"
        ],
        "correcta": 1,
        "explicacion": "El multiplicador es la utilidad marginal del ingreso (teorema de la envolvente)."
      }
    ]
  },
  {
    "id": "M7",
    "titulo": "M7 · Cálculo integral",
    "descripcion": "Integrales indefinidas y definidas, excedentes (Chiang, cap. 14).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "¿Cuánto vale ∫ 3x² dx?",
        "opciones": [
          "6x + C",
          "x³ + C",
          "3x³ + C",
          "x³/3 + C"
        ],
        "correcta": 1,
        "explicacion": "Regla de la potencia inversa: 3 · x³/3 = x³, más la constante C."
      },
      {
        "nivel": "Intermedia",
        "texto": "¿Cuánto vale la integral de 0 a 2 de (2x + 1) dx?",
        "opciones": [
          "4",
          "5",
          "6",
          "8"
        ],
        "correcta": 2,
        "explicacion": "[x² + x] de 0 a 2 = (4 + 2) − 0 = 6."
      },
      {
        "nivel": "Avanzada",
        "texto": "Demanda: P = 20 − Q. Si el precio de mercado es 8, ¿cuál es el excedente del consumidor?",
        "opciones": [
          "72",
          "96",
          "144",
          "36"
        ],
        "correcta": 0,
        "explicacion": "Q = 12. EC = ∫₀¹² (20 − Q) dQ − 8·12 = 168 − 96 = 72 (el triángulo ½·12·12)."
      }
    ]
  },
  {
    "id": "M8",
    "titulo": "M8 · Análisis dinámico (optativo)",
    "descripcion": "Ecuaciones diferenciales y en diferencias, estabilidad (Chiang, cap. 15 y 17).",
    "preguntas": [
      {
        "nivel": "Básica",
        "texto": "¿Cuál es la solución de dy/dt = 0,05y con y(0) = y₀?",
        "opciones": [
          "y = y₀ + 0,05t",
          "y = 0,05 y₀ t",
          "y = y₀ e^(0,05t)",
          "y = y₀ e^(−0,05t)"
        ],
        "correcta": 2,
        "explicacion": "Crecimiento exponencial a tasa constante del 5 %."
      },
      {
        "nivel": "Intermedia",
        "texto": "Para y(t+1) = 0,5 y(t) + 10, ¿cuál es el equilibrio y es estable?",
        "opciones": [
          "y* = 20, estable",
          "y* = 20, inestable",
          "y* = 10, estable",
          "y* = 5, inestable"
        ],
        "correcta": 0,
        "explicacion": "y* = 0,5y* + 10 → y* = 20. Es estable porque |0,5| < 1."
      },
      {
        "nivel": "Avanzada",
        "texto": "Telaraña: Qd = 18 − 3P(t), Qs = −3 + 4P(t−1). ¿Cómo evoluciona el precio?",
        "opciones": [
          "Converge oscilando",
          "Diverge oscilando",
          "Converge sin oscilar",
          "Se queda constante"
        ],
        "correcta": 1,
        "explicacion": "P(t) = 7 − (4/3)P(t−1). Coeficiente −4/3: negativo (oscila) y |−4/3| > 1 (diverge)."
      }
    ]
  }
];
