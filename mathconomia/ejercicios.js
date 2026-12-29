// Generadores de ejercicios del Centro de práctica (practica.html).
// Cada tema tiene 3 niveles; cada nivel es una función que recibe un azar "r" y devuelve
//   { t: enunciado, r: respuesta numérica, d: respuesta escrita, pista, pasos: [...] }      (se responde escribiendo un número)
//   { t, ops: [opciones], ok: posición correcta, pista, pasos }                              (se responde eligiendo)
// El M1 es solo repaso general de matemáticas; las aplicaciones a la economía empiezan en el M2.
const EJERCICIOS = (function () {
  // ---- Azar con semilla: la misma semilla da los mismos ejercicios ----
  function azar(semilla) {
    let h = 1779033703;
    for (const ch of String(semilla)) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const n = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    n(); n();
    const r = { ent: (x, y) => x + Math.floor(n() * (y - x + 1)), de: (l) => l[Math.floor(n() * l.length)] };
    r.no0 = (x, y) => { let v; do v = r.ent(x, y); while (v === 0); return v; };
    r.mezcla = (l) => { const c = l.slice(); for (let i = c.length - 1; i > 0; i--) { const j = r.ent(0, i); [c[i], c[j]] = [c[j], c[i]]; } return c; };
    return r;
  }

  // ---- Escritura ----
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const N = (x) => String(Math.round(x * 1e6) / 1e6).replace("-", "−").replace(".", ",");
  const P = (x) => (x < 0 ? `(${N(x)})` : N(x));                        // negativo entre paréntesis
  const S = (x) => (x < 0 ? `− ${N(-x)}` : `+ ${N(x)}`);                // con signo delante
  const F = (a, b) => `<span class="fr"><i>${a}</i><b>/</b><i>${b}</i></span>`;
  const simp = (a, b) => { const g = mcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
  const Fs = (a, b) => { const [p, q] = simp(a, b); return q === 1 ? N(p) : p < 0 ? "−" + F(-p, q) : F(p, q); };
  const E = (base, e) => `${base}<sup>${typeof e === "number" ? N(e) : e}</sup>`;
  const RZ = (x) => `√<span class="rz">${x}</span>`;
  // polinomio: coeficientes de mayor a menor grado
  function pol(c, v = "x") {
    const g = c.length - 1; let s = "";
    c.forEach((k, i) => {
      if (!k) return;
      const e = g - i, abs = Math.abs(k), cuerpo = (abs === 1 && e ? "" : N(abs)) + (e ? (e === 1 ? v : E(v, e)) : "");
      s += s ? (k < 0 ? " − " : " + ") + cuerpo : (k < 0 ? "−" : "") + cuerpo;
    });
    return s || "0";
  }
  const bin = (k) => `(x ${S(k)})`;
  const num = (t, r, pista, pasos, d) => ({ t, r, d: d || N(r), pista, pasos });
  const elegir = (r, t, buena, malas, pista, pasos) => {
    const ops = r.mezcla([buena, ...[...new Set(malas)].filter((m) => m !== buena).slice(0, 3)]);
    return { t, ops, ok: ops.indexOf(buena), pista, pasos };
  };

  const TEMAS = [
    { id: "jer", modulo: "M1", titulo: "Jerarquía de operaciones", gen: [
      (r) => { const a = r.ent(2, 15), b = r.ent(2, 9), c = r.ent(2, 9); return num(`${a} + ${b} · ${c}`, a + b * c, "La multiplicación va antes que la suma.", [`${b} · ${c} = ${b * c}`, `${a} + ${b * c} = ${a + b * c}`]); },
      (r) => { const b = r.ent(1, 5), a = b + r.ent(2, 6), c = r.ent(2, 5), d = r.ent(2, 5), k = a - b; return num(`(${a} − ${b})² − ${c} · ${d}`, k * k - c * d, "Paréntesis, luego potencia, luego producto y al final la resta.", [`${a} − ${b} = ${k}`, `${k}² = ${k * k} y ${c} · ${d} = ${c * d}`, `${k * k} − ${c * d} = ${N(k * k - c * d)}`]); },
      (r) => { const e = r.ent(2, 6), k = r.ent(2, 4), d = r.ent(1, 5), b = r.ent(2, 5), q = Math.floor((b * k * k) / e) + r.ent(1, 4), a = q * e - b * k * k; return num(`[${a} + ${b} · (${k + d} − ${d})²] ÷ ${e}`, q, "Empieza por el paréntesis más interno.", [`${k + d} − ${d} = ${k} y ${k}² = ${k * k}`, `${b} · ${k * k} = ${b * k * k}`, `${a} + ${b * k * k} = ${q * e}`, `${q * e} ÷ ${e} = ${q}`]); },
    ] },
    { id: "fra", modulo: "M1", titulo: "Fracciones", gen: [
      (r) => { const d = r.ent(5, 12), a = r.ent(1, d - 2), b = r.ent(1, d - 1 - a); return num(`${F(a, d)} + ${F(b, d)}`, (a + b) / d, "Con el mismo denominador solo se suman los numeradores.", [`${a} + ${b} = ${a + b}, el denominador queda igual`, `Resultado: ${Fs(a + b, d)}`], Fs(a + b, d)); },
      (r) => { const b = r.ent(2, 9); let d; do d = r.ent(2, 9); while (d === b); const a = r.ent(1, b - 1), c = r.ent(1, d - 1), s = r.de([1, -1]), m = (b * d) / mcd(b, d), n = (a * m) / b + (s * c * m) / d; return num(`${F(a, b)} ${s > 0 ? "+" : "−"} ${F(c, d)}`, n / m, `Busca el común denominador: ${m} sirve.`, [`${Fs(a, b)} = ${F((a * m) / b, m)} y ${Fs(c, d)} = ${F((c * m) / d, m)}`, `Numerador: ${(a * m) / b} ${s > 0 ? "+" : "−"} ${(c * m) / d} = ${N(n)}`, `Resultado: ${Fs(n, m)}`], Fs(n, m)); },
      (r) => { const b = r.ent(2, 6), d = r.ent(2, 6), a = r.ent(1, b - 1), c = r.ent(1, d - 1), e = r.ent(2, 7), f = r.ent(2, 7), n = a * d + c * b, m = b * d; return num(`( ${F(a, b)} + ${F(c, d)} ) ÷ ${F(e, f)}`, (n * f) / (m * e), "Primero la suma. Dividir entre una fracción es multiplicar por su inversa.", [`Suma: ${Fs(n, m)}`, `${Fs(n, m)} · ${F(f, e)}`, `Resultado: ${Fs(n * f, m * e)}`], Fs(n * f, m * e)); },
    ] },
    { id: "por", modulo: "M1", titulo: "Porcentajes", gen: [
      (r) => { const p = r.de([5, 10, 15, 20, 25, 30, 40, 60, 75]), x = 20 * r.ent(2, 25); return num(`¿Cuánto es el ${p} % de ${x}?`, (p * x) / 100, `${p} % es ${p}/100.`, [`${p}/100 · ${x} = ${N((p * x) / 100)}`]); },
      (r) => { const p = r.de([5, 10, 15, 20, 25, 30, 40]), x = 20 * r.ent(2, 20), s = r.de([1, -1]), y = (x * (100 + s * p)) / 100; return num(`Un número vale ${x}. ¿Cuánto queda si ${s > 0 ? "aumenta" : "disminuye"} un ${p} %?`, y, `Multiplica por 1 ${s > 0 ? "+" : "−"} ${N(p / 100)}.`, [`Factor: 1 ${s > 0 ? "+" : "−"} ${N(p / 100)} = ${N(1 + (s * p) / 100)}`, `${x} · ${N(1 + (s * p) / 100)} = ${N(y)}`]); },
      (r) => { const p = r.de([10, 20, 25, 40, 50]), x = 20 * r.ent(2, 20), y = (x * (100 - p)) / 100; return num(`Pagaste Bs ${N(y)} por una mochila que tenía ${p} % de descuento. ¿Cuál era el precio original, en Bs?`, x, "El precio pagado es el original por (1 − descuento). Para deshacerlo, divide.", [`Precio · ${N(1 - p / 100)} = ${N(y)}`, `Precio = ${N(y)} ÷ ${N(1 - p / 100)} = ${x}`, `Ojo: sumarle ${p} % a ${N(y)} no devuelve el precio original`]); },
    ] },
    { id: "pot", modulo: "M1", titulo: "Potencias y exponentes", gen: [
      (r) => { const b = r.ent(2, 9), m = r.ent(2, 7), n = r.ent(2, 7); return num(`${E(b, m)} · ${E(b, n)} = ${E(b, "?")}. ¿Cuál es el exponente?`, m + n, "Misma base que se multiplica: los exponentes se suman.", [`${m} + ${n} = ${m + n}`]); },
      (r) => { const b = r.ent(2, 9), m = r.ent(2, 5), n = r.ent(2, 4), k = r.ent(1, 6); return num(`${E(`(${E(b, m)})`, n)} ÷ ${E(b, k)} = ${E(b, "?")}. ¿Cuál es el exponente?`, m * n - k, "Potencia de potencia: se multiplica. División: se resta.", [`${m} · ${n} = ${m * n}`, `${m * n} − ${k} = ${m * n - k}`]); },
      (r) => { if (r.ent(0, 1)) { const b = r.ent(2, 5), n = r.ent(2, 3), v = b ** n; return num(`Calcula ${E(b, -n)}`, 1 / v, "Un exponente negativo manda la potencia al denominador.", [`${E(b, -n)} = ${F(1, E(b, n))}`, `Resultado: ${F(1, v)}`], F(1, v)); } const k = r.ent(2, 5), q = r.de([2, 3]), p = r.de([1, 2, 3].filter((z) => z !== q)), v = k ** q; return num(`Calcula ${E(v, `${p}/${q}`)}`, k ** p, "El denominador del exponente es el índice de la raíz.", [`La raíz ${q === 2 ? "cuadrada" : "cúbica"} de ${v} es ${k}`, `${E(k, p)} = ${k ** p}`]); },
    ] },
    { id: "rad", modulo: "M1", titulo: "Radicales", gen: [
      (r) => { const k = r.ent(3, 15); return num(`Calcula ${RZ(k * k)}`, k, "¿Qué número positivo multiplicado por sí mismo da eso?", [`${k} · ${k} = ${k * k}`]); },
      (r) => { const k = r.ent(2, 7), m = r.de([2, 3, 5, 6, 7]); return num(`Simplifica: ${RZ(k * k * m)} = <b>?</b> · ${RZ(m)}. ¿Qué número va en <b>?</b>`, k, `Divide ${k * k * m} entre ${m}: queda un cuadrado perfecto.`, [`${k * k * m} = ${k * k} · ${m}`, `${RZ(k * k)} = ${k}`]); },
      (r) => { const m = r.de([2, 3, 5, 7]), a = r.ent(3, 7), b = r.ent(2, a - 1), s = r.de([1, -1]); return num(`${RZ(a * a * m)} ${s > 0 ? "+" : "−"} ${RZ(b * b * m)} = <b>?</b> · ${RZ(m)}. ¿Qué número va en <b>?</b>`, a + s * b, "Simplifica cada raíz y luego junta las que son iguales.", [`${RZ(a * a * m)} = ${a}${RZ(m)} y ${RZ(b * b * m)} = ${b}${RZ(m)}`, `${a} ${s > 0 ? "+" : "−"} ${b} = ${a + s * b}`]); },
    ] },
    { id: "fac", modulo: "M1", titulo: "Factorización", gen: [
      (r) => { const g = r.ent(2, 6), a = r.ent(1, 5); let b; do b = r.no0(-7, 7); while (mcd(a, b) !== 1 || Math.abs(b) === 1); const f = (k, p, q) => `${k}x(${pol([p, q])})`; return elegir(r, `Factoriza ${pol([g * a, g * b, 0])}`, f(g, a, b), [f(g, a, -b), f(g, a, g * b), `${g}(${pol([a, b])})`], "¿Qué número y qué letra se repiten en los dos términos?", [`El factor común es ${g}x`, `${pol([g * a, g * b, 0])} = ${f(g, a, b)}`]); },
      (r) => { const p = r.no0(-7, 7); let q; do q = r.no0(-7, 7); while (q === p || q === -p); const o = (a, b) => (a < b ? bin(a) + bin(b) : bin(b) + bin(a)); return elegir(r, `Factoriza ${pol([1, p + q, p * q])}`, o(p, q), [o(-p, -q), o(-p, q), o(p, -q)], `Dos números que sumen ${N(p + q)} y multipliquen ${N(p * q)}.`, [`${N(p)} y ${N(q)}: suman ${N(p + q)} y multiplican ${N(p * q)}`, `Resultado: ${o(p, q)}`]); },
      (r) => { const a = r.ent(2, 5); let b; do b = r.ent(1, 9); while (mcd(a, b) !== 1); return elegir(r, `Factoriza ${pol([a * a, 0, -b * b])}`, `(${a}x − ${b})(${a}x + ${b})`, [`(${a}x − ${b})²`, `(${a}x + ${b})²`, `(${a * a}x − ${b})(x + ${b})`], "Es una diferencia de cuadrados.", [`${pol([a * a, 0, 0])} = (${a}x)² y ${b * b} = ${b}²`, `A² − B² = (A − B)(A + B)`]); },
    ] },
    { id: "ecu", modulo: "M1", titulo: "Ecuaciones", gen: [
      (r) => { const a = r.ent(2, 9), x = r.no0(-9, 9), b = r.no0(-12, 12); return num(`Resuelve: ${pol([a, b])} = ${N(a * x + b)}. x = ?`, x, `Primero deshazte del ${N(b)}.`, [`${a}x = ${N(a * x + b)} ${S(-b)} = ${N(a * x)}`, `x = ${N(a * x)} ÷ ${a} = ${N(x)}`]); },
      (r) => { const c = r.ent(1, 5), k = r.ent(2, 5), a = c + k, x = r.no0(-8, 8), b = r.no0(-10, 10), d = k * x + b; return num(`Resuelve: ${pol([a, b])} = ${pol([c, d])}. x = ?`, x, "Junta las x de un lado y los números del otro.", [`${pol([a, 0])} − ${pol([c, 0])} = ${N(d)} ${S(-b)}`, `${k}x = ${N(k * x)}`, `x = ${N(x)}`]); },
      (r) => { const p = r.ent(-6, 5), q = r.ent(p + 1, 7); return num(`Resuelve ${pol([1, -(p + q), p * q])} = 0. ¿Cuál es la solución <b>mayor</b>?`, q, "Factoriza o usa la fórmula general.", [`Se factoriza como ${p ? bin(-p) : "x"}${q ? bin(-q) : "x"} = 0`, `Soluciones: ${N(p)} y ${N(q)}`, `La mayor es ${N(q)}`]); },
    ] },
    { id: "ine", modulo: "M1", titulo: "Inecuaciones", gen: [
      (r) => { const a = r.ent(2, 6), x = r.no0(-7, 7), b = r.no0(-9, 9); return elegir(r, `Resuelve ${pol([a, b])} &lt; ${N(a * x + b)}`, `x &lt; ${N(x)}`, [`x &gt; ${N(x)}`, `x &lt; ${N(-x)}`, `x &gt; ${N(-x)}`], "Se resuelve como una ecuación. Dividir entre un positivo no cambia el signo.", [`${a}x &lt; ${N(a * x)}`, `x &lt; ${N(x)}`]); },
      (r) => { const a = r.ent(2, 6), x = r.no0(-7, 7), b = r.no0(-9, 9); return elegir(r, `Resuelve ${pol([-a, b])} &lt; ${N(-a * x + b)}`, `x &gt; ${N(x)}`, [`x &lt; ${N(x)}`, `x &lt; ${N(-x)}`, `x &gt; ${N(-x)}`], "Al dividir entre un negativo, el signo se da la vuelta.", [`−${a}x &lt; ${N(-a * x)}`, `Se divide entre −${a} y el signo cambia: x &gt; ${N(x)}`]); },
      (r) => { const a = r.ent(1, 8), b = r.ent(2, 7); return num(`¿Cuántos números <b>enteros</b> cumplen |x − ${a}| &lt; ${b}?`, 2 * b - 1, `Son los que están a menos de ${b} de distancia de ${a}.`, [`${N(a - b)} &lt; x &lt; ${a + b}`, `Enteros de ${N(a - b + 1)} a ${a + b - 1}: ${2 * b - 1}`]); },
    ] },
    { id: "sis", modulo: "M1", titulo: "Sistemas de ecuaciones", gen: [
      (r) => { const x = r.ent(-5, 9), y = r.no0(-5, 9); return num(`x + y = ${N(x + y)}<br>x − y = ${N(x - y)}<br>x = ?`, x, "Suma las dos ecuaciones: la y desaparece.", [`2x = ${N(2 * x)}`, `x = ${N(x)}, y = ${N(y)}`]); },
      (r) => { const x = r.ent(-4, 6), y = r.no0(-4, 6), a = r.ent(2, 5); return num(`${pol([a, 0])} + y = ${N(a * x + y)}<br>x − y = ${N(x - y)}<br>x = ?`, x, "Suma las ecuaciones para eliminar la y.", [`${a + 1}x = ${N((a + 1) * x)}`, `x = ${N(x)}, y = ${N(y)}`]); },
      (r) => { const x = r.ent(-4, 6), y = r.no0(-4, 6), a = r.ent(2, 4), b = r.ent(2, 4), c = r.ent(2, 4); let d; do d = r.ent(2, 5); while (a * d + b * c === 0); const D = a * d + b * c; return num(`${a}x + ${b}y = ${N(a * x + b * y)}<br>${c}x − ${d}y = ${N(c * x - d * y)}<br>x = ?`, x, `Multiplica la primera por ${d} y la segunda por ${b}, y suma.`, [`${a * d}x + ${b * d}y = ${N(d * (a * x + b * y))}`, `${c * b}x − ${b * d}y = ${N(b * (c * x - d * y))}`, `${D}x = ${N(D * x)}, así que x = ${N(x)} e y = ${N(y)}`]); },
    ] },
    { id: "rec", modulo: "M2", titulo: "La recta", gen: [
      (r) => { const x = r.ent(-4, 3), h = r.ent(1, 5), m = r.no0(-4, 4), y = r.ent(-5, 5); return num(`¿Cuál es la pendiente de la recta que pasa por (${N(x)}, ${N(y)}) y (${N(x + h)}, ${N(y + m * h)})?`, m, "Lo que sube dividido entre lo que avanza.", [`m = (${N(y + m * h)} − ${P(y)}) ÷ (${N(x + h)} − ${P(x)})`, `m = ${N(m * h)} ÷ ${h} = ${N(m)}`]); },
      (r) => { const m = r.no0(-4, 4), b = r.ent(-8, 8), x = r.no0(-4, 4); return num(`Una recta tiene pendiente ${N(m)} y pasa por (${N(x)}, ${N(m * x + b)}). ¿Dónde corta al eje y?`, b, "Usa y = mx + b y despeja b.", [`${N(m * x + b)} = ${P(m)} · ${P(x)} + b`, `b = ${N(m * x + b)} ${S(-m * x)} = ${N(b)}`]); },
      (r) => { const p = r.ent(2, 9), b = r.ent(1, 4), d = r.ent(1, 4), c = r.ent(1, 6), a = (b + d) * p + c; return num(`La demanda es Q = ${a} − ${b === 1 ? "" : b}P y la oferta es Q = ${c} + ${d === 1 ? "" : d}P. ¿Cuál es el precio de equilibrio?`, p, "En el equilibrio, cantidad demandada = cantidad ofrecida.", [`${a} − ${b === 1 ? "" : b}P = ${c} + ${d === 1 ? "" : d}P`, `${a - c} = ${b + d}P`, `P = ${p}`]); },
    ] },
    { id: "par", modulo: "M2", titulo: "La parábola", gen: [
      (r) => { const a = r.de([1, 1, 2, -1]), h = r.no0(-5, 5), c = r.ent(-6, 6); return num(`¿Cuál es la coordenada <b>x</b> del vértice de y = ${pol([a, -2 * a * h, c])}?`, h, "x del vértice = −b ÷ (2a).", [`a = ${N(a)}, b = ${N(-2 * a * h)}`, `x = ${N(2 * a * h)} ÷ ${P(2 * a)} = ${N(h)}`]); },
      (r) => { const h = r.no0(-4, 4), k = r.ent(-8, 8); return num(`¿Cuál es el valor <b>mínimo</b> de y = ${pol([1, -2 * h, h * h + k])}?`, k, "El mínimo está en el vértice: calcula x = −b ÷ (2a) y reemplaza.", [`x = ${N(h)}`, `y = ${N(h * h)} ${S(-2 * h * h)} ${S(h * h + k)} = ${N(k)}`]); },
      (r) => { const b = r.ent(1, 4), q = r.ent(3, 15); return num(`El ingreso de una empresa es I = ${2 * b * q}q − ${b === 1 ? "" : b}q². ¿Con qué cantidad q es máximo?`, q, "La parábola abre hacia abajo: el máximo está en el vértice.", [`q = ${2 * b * q} ÷ (2 · ${b})`, `q = ${q}`]); },
    ] },
    { id: "exp", modulo: "M2", titulo: "Exponenciales y logaritmos", gen: [
      (r) => { const b = r.de([2, 3, 5]), x = r.ent(2, b === 2 ? 7 : 4); return num(`Resuelve ${E(b, "x")} = ${b ** x}. x = ?`, x, `Escribe ${b ** x} como potencia de ${b}.`, [`${b ** x} = ${E(b, x)}`, `x = ${x}`]); },
      (r) => { const b = r.de([2, 3, 5, 10]), x = r.ent(2, b === 2 ? 7 : 4), neg = r.ent(0, 2) === 0; return num(`Calcula log<sub>${b}</sub>(${neg ? `1/${b ** x}` : b ** x})`, neg ? -x : x, `¿A qué exponente hay que elevar ${b} para obtener ese número?`, [`${E(b, neg ? -x : x)} = ${neg ? `1/${b ** x}` : b ** x}`, `El logaritmo es ${N(neg ? -x : x)}`]); },
      (r) => { const b = r.de([2, 3]), x = r.ent(3, 5), k = r.ent(1, x - 1), m = b ** k * r.de([5, 7]), n = m / b ** k, tot = x; const A = b ** (tot - k) * n; return num(`Calcula log<sub>${b}</sub>(${m}) + log<sub>${b}</sub>(${A}) − 2 · log<sub>${b}</sub>(${n})`, tot, "Suma de logaritmos = logaritmo del producto. El 2 de adelante sube como exponente.", [`Todo junto: log<sub>${b}</sub>(${m} · ${A} ÷ ${n}²)`, `${m} · ${A} ÷ ${n * n} = ${b ** tot}`, `log<sub>${b}</sub>(${b ** tot}) = ${tot}`]); },
    ] },
    { id: "fun", modulo: "M2", titulo: "Composición e inversa", gen: [
      (r) => { const a = r.no0(-3, 3), b = r.no0(-6, 6), c = r.ent(-6, 6), x = r.no0(-3, 4); return num(`Si f(x) = ${pol([a, b, c])}, ¿cuánto vale f(${N(x)})?`, a * x * x + b * x + c, "Reemplaza cada x por el número, con paréntesis.", [`${N(a)} · (${N(x)})² ${S(b)} · ${P(x)}${c ? " " + S(c) : ""}`, `= ${N(a * x * x)} ${S(b * x)}${c ? " " + S(c) : ""} = ${N(a * x * x + b * x + c)}`]); },
      (r) => { const a = r.ent(2, 5), b = r.no0(-6, 6), c = r.no0(-4, 4), x = r.ent(-3, 4), g = x * x + c; return num(`f(x) = ${pol([a, b])} y g(x) = ${pol([1, 0, c])}. ¿Cuánto vale f(g(${N(x)}))?`, a * g + b, "Primero la función de adentro.", [`g(${N(x)}) = ${N(g)}`, `f(${N(g)}) = ${a} · ${P(g)} ${S(b)} = ${N(a * g + b)}`]); },
      (r) => { const a = r.ent(2, 7), b = r.no0(-9, 9), x = r.no0(-6, 8); return num(`Si f(x) = ${pol([a, b])}, ¿cuánto vale f<sup>−1</sup>(${N(a * x + b)})?`, x, "La inversa pregunta: ¿qué x produce ese resultado?", [`${pol([a, b])} = ${N(a * x + b)}`, `${a}x = ${N(a * x)}, x = ${N(x)}`]); },
    ] },
    { id: "lim", modulo: "M3", titulo: "Límites", gen: [
      (r) => { const a = r.no0(-4, 4), b = r.no0(-5, 5), x = r.ent(-3, 4); return num(`lím<sub>x→${N(x)}</sub> (${pol([1, a, b])})`, x * x + a * x + b, "Es un polinomio: basta con reemplazar.", [`${N(x * x)} ${S(a * x)} ${S(b)} = ${N(x * x + a * x + b)}`]); },
      (r) => { const a = r.no0(-6, 6); let c; do c = r.no0(-6, 6); while (c === -a || c === a); return num(`lím<sub>x→${N(a)}</sub> ${F(pol([1, c - a, -a * c]), pol([1, -a]))}`, a + c, "Da 0/0: factoriza el numerador y simplifica.", [`${pol([1, c - a, -a * c])} = ${bin(-a)}${bin(c)}`, `Se cancela ${bin(-a)} y queda x ${S(c)}`, `${N(a)} ${S(c)} = ${N(a + c)}`]); },
      (r) => { const k = r.no0(-5, 5), b = r.ent(1, 5), c = r.no0(-9, 9), d = r.no0(-9, 9); return num(`lím<sub>x→∞</sub> ${F(pol([k * b, c, 0]), pol([b, 0, d]))}`, k, "Mandan los términos de mayor grado.", [`Divide todo entre x²: los demás términos se van a 0`, `${N(k * b)} ÷ ${b} = ${N(k)}`]); },
    ] },
    { id: "der", modulo: "M3", titulo: "Derivadas", gen: [
      (r) => { const a = r.no0(-5, 5), b = r.no0(-7, 7), c = r.ent(-9, 9), x = r.ent(-3, 4); return num(`Si f(x) = ${pol([a, b, c])}, ¿cuánto vale f′(${N(x)})?`, 2 * a * x + b, "Baja el exponente y réstale uno. La constante desaparece.", [`f′(x) = ${pol([2 * a, b])}`, `f′(${N(x)}) = ${N(2 * a * x)} ${S(b)} = ${N(2 * a * x + b)}`]); },
      (r) => { const a = r.ent(2, 4), n = r.ent(2, 4), x = r.ent(-1, 2), u = r.no0(-2, 2), b = u - a * x; return num(`Si f(x) = ${E(`(${pol([a, b])})`, n)}, ¿cuánto vale f′(${N(x)})?`, n * a * u ** (n - 1), "Regla de la cadena: no olvides la derivada de adentro.", [`f′(x) = ${n * a} · ${n === 2 ? `(${pol([a, b])})` : E(`(${pol([a, b])})`, n - 1)}`, `En x = ${N(x)} el paréntesis vale ${N(u)}`, `f′(${N(x)}) = ${N(n * a * u ** (n - 1))}`]); },
      (r) => { const a = r.ent(1, 4), q = r.ent(2, 12); return num(`El costo total es C = ${a === 1 ? "" : a}q² + ${a * q * q}. ¿Con qué cantidad q (positiva) es <b>mínimo el costo medio</b>?`, q, "Costo medio = C ÷ q. Deriva e iguala a 0.", [`CMe = ${a === 1 ? "" : a}q + ${a * q * q}/q`, `CMe′ = ${a} − ${a * q * q}/q² = 0`, `q² = ${q * q}, así que q = ${q}`]); },
    ] },
  ];

  // Lee lo que escribe el estudiante: 3 · -2 · 0,75 · 3/4 · 1 1/2 no se admite
  function leer(s) {
    s = String(s).trim().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/,/g, ".").replace(/^(x|y|p|q)=/i, "").replace(/%$/, "");
    const m = s.match(/^([+-]?\d*\.?\d+)(?:\/([+-]?\d*\.?\d+))?$/);
    if (!m) return null;
    const v = Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2]));
    return Number.isFinite(v) ? v : null;
  }
  const correcta = (ej, valor) => (ej.ops ? Number(valor) === ej.ok : valor !== null && Math.abs(valor - ej.r) < 0.0006 + 1e-9 && (Number.isInteger(ej.r) ? Math.abs(valor - ej.r) < 1e-6 : true));
  const crear = (tema, nivel, semilla) => TEMAS.find((t) => t.id === tema).gen[nivel](azar(semilla));
  return { TEMAS, azar, crear, leer, correcta, N };
})();

// ¿En qué paso está el error? "mal" = posición del paso equivocado, contando desde 0.
const DETECTIVE = [
  { t: "Calcular 2 + 3 · 4", pasos: ["2 + 3 · 4", "= 5 · 4", "= 20"], mal: 1, por: "Sumó antes de multiplicar. Lo correcto: 3 · 4 = 12 y 2 + 12 = 14." },
  { t: "Sumar 1/2 + 1/3", pasos: ["1/2 + 1/3", "= (1 + 1)/(2 + 3)", "= 2/5"], mal: 1, por: "Los denominadores no se suman. Con denominador 6: 3/6 + 2/6 = 5/6." },
  { t: "Desarrollar (x + 3)²", pasos: ["(x + 3)²", "= x² + 3²", "= x² + 9"], mal: 1, por: "Falta el doble producto: (x + 3)² = x² + 6x + 9." },
  { t: "Resolver −2x < 6", pasos: ["−2x < 6", "Divido entre −2", "x < −3"], mal: 2, por: "Al dividir entre un negativo, el signo se da la vuelta: x > −3." },
  { t: "Resolver 3(x − 2) = 9", pasos: ["3(x − 2) = 9", "3x − 2 = 9", "3x = 11", "x = 11/3"], mal: 1, por: "El 3 multiplica a los dos términos: 3x − 6 = 9, así que x = 5." },
  { t: "Subir 10 % y luego bajar 10 % a 100", pasos: ["100 sube 10 % → 110", "110 baja 10 % → 110 − 10", "= 100"], mal: 1, por: "El segundo 10 % se calcula sobre 110: 110 − 11 = 99." },
  { t: "Simplificar √(9 + 16)", pasos: ["√(9 + 16)", "= √9 + √16", "= 3 + 4", "= 7"], mal: 1, por: "La raíz de una suma no es la suma de las raíces: √25 = 5." },
  { t: "Resolver x² = 5x", pasos: ["x² = 5x", "Divido ambos lados entre x", "x = 5 es la única solución"], mal: 1, por: "Al dividir entre x se pierde x = 0. Mejor: x(x − 5) = 0, con x = 0 o x = 5." },
  { t: "Simplificar 2³ · 2⁴", pasos: ["2³ · 2⁴", "= 2¹²", "= 4096"], mal: 1, por: "Los exponentes se suman, no se multiplican: 2⁷ = 128." },
  { t: "Calcular 3/4 ÷ 1/2", pasos: ["3/4 ÷ 1/2", "= 3/4 · 2/1", "= 6/4", "= 2/3"], mal: 3, por: "6/4 se simplifica a 3/2 (se divide arriba y abajo entre 2)." },
  { t: "Resolver x² − 9 = 0", pasos: ["x² − 9 = 0", "x² = 9", "x = 3, y nada más"], mal: 2, por: "También (−3)² = 9. Las soluciones son x = 3 y x = −3." },
  { t: "Calcular −3²", pasos: ["−3²", "= (−3) · (−3)", "= 9"], mal: 1, por: "Sin paréntesis, la potencia va primero y el signo después: −(3²) = −9." },
];
if (typeof module !== "undefined") module.exports = { EJERCICIOS, DETECTIVE };
