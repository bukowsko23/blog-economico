// Centro de práctica: guía y reto del día, gimnasio, laboratorio, detective y banco imprimible.
// Los ejercicios están en ejercicios.js y la guía diaria en GUIAS (contenido.js).
(function () {
  const $ = (s, d = document) => d.querySelector(s);
  const X = EJERCICIOS, NIVEL = ["🟢 Básico", "🟡 Intermedio", "🔴 Avanzado"];
  const tema = (id) => X.TEMAS.find((t) => t.id === id);
  const hoy = new Date(Date.now() - 4 * 3600 * 1000).toISOString().slice(0, 10);   // hora de Bolivia
  const alAzar = () => Math.random().toString(36).slice(2);
  const CLAVE = "mathconomia-practica";
  let avance = { medallas: {}, retos: {} };
  try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g && g.medallas && g.retos) avance = g; } catch (e) { /* sin memoria: igual funciona */ }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(avance)); } catch (e) { /* igual */ } };

  // Una pregunta con su respuesta, pista y solución. alResponder(acierto) se llama una sola vez.
  let serie = 0;
  function pregunta(caja, ej, alResponder) {
    const id = "ej" + ++serie;
    caja.innerHTML = `<form class="pr-ej" novalidate>
      <p class="pr-enunciado" id="${id}">${ej.t}</p>
      ${ej.ops ? `<div role="radiogroup" aria-labelledby="${id}">${ej.ops.map((o, k) => `<label class="diag-op"><input type="radio" name="${id}" value="${k}"> ${o}</label>`).join("")}</div>`
        : `<label>Tu respuesta: <input class="pr-num" autocomplete="off" aria-describedby="${id}" placeholder="ej.: −3, 0,5 o 3/4"></label>`}
      <p><button class="pr-boton">✔ Comprobar</button> <button type="button" class="pr-boton pr-pista">💡 Pista</button></p>
      <div class="pr-salida" role="status"></div></form>`;
    const f = $("form", caja), sal = $(".pr-salida", caja);
    let intentos = 0;
    $(".pr-pista", f).onclick = () => { sal.innerHTML = `<p>💡 ${ej.pista}</p>`; };
    f.onsubmit = (e) => {
      e.preventDefault();
      const marcado = ej.ops && $("input:checked", f);
      const v = ej.ops ? (marcado ? marcado.value : null) : X.leer($(".pr-num", f).value);
      if (v === null) { sal.innerHTML = `<p>${ej.ops ? "Elige una opción." : "Escribe un número, un decimal o una fracción como 3/4."}</p>`; return; }
      const bien = X.correcta(ej, v);
      intentos++;
      if (!bien && intentos === 1) { sal.innerHTML = `<p>❌ Todavía no. Tienes otro intento. 💡 ${ej.pista}</p>`; return; }
      sal.innerHTML = `<p class="${bien ? "pr-bien" : "pr-mal"}">${bien ? (intentos === 1 ? "✅ ¡Correcto!" : "✅ ¡Correcto, al segundo intento!") : `❌ La respuesta era <b>${ej.ops ? ej.ops[ej.ok] : ej.d}</b>. Mira el camino:`}</p><ol class="pr-pasos">${ej.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>`;
      f.querySelectorAll("input, button").forEach((b) => (b.disabled = true));
      alResponder(bien, sal);
    };
  }
  const boton = (texto, accion) => { const b = document.createElement("button"); b.type = "button"; b.className = "pr-boton pr-seguir"; b.textContent = texto; b.onclick = accion; return b; };

  // ---- Guía del día ----
  const guias = typeof GUIAS === "undefined" ? [] : GUIAS;
  const guiaHoy = guias.find((g) => g.fecha === hoy) || guias.find((g) => g.fecha > hoy) || guias[guias.length - 1];
  const verGuia = (g) => {
    const i = guias.indexOf(g);
    $("#guia-caja").innerHTML = `<div class="cuadro-aviso pr-guia"><b>${g.fecha === hoy ? "Hoy · " : g.fecha > hoy ? "Próxima guía · " : "Guía anterior · "}${g.dia}: ${g.titulo}</b>
      <ol>${g.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>
      <p>Practica: ${g.temas.map((t) => `<a href="#gimnasio" data-tema="${t}">${tema(t).titulo}</a>`).join(" · ")}</p></div>
      <p class="centro chico">${guias.map((o, j) => (j === i ? `<b>${o.dia}</b>` : `<a href="#guia" data-guia="${j}">${o.dia}</a>`)).join(" | ")}</p>`;
  };
  if (guiaHoy) verGuia(guiaHoy); else $("#guia-caja").innerHTML = "<p>La guía se publica pronto.</p>";
  $("#guia-caja").addEventListener("click", (e) => {
    const g = e.target.closest("[data-guia]"), t = e.target.closest("[data-tema]");
    if (g) { e.preventDefault(); verGuia(guias[g.dataset.guia]); }
    if (t) { $("#gm-tema").value = t.dataset.tema; nuevoGm(); }
  });

  // ---- Reto del día ----
  const conEjercicios = [...new Set(X.TEMAS.map((t) => t.modulo))];
  const retoCaja = $("#reto-caja");
  function temasDelReto() {
    if (guiaHoy && guiaHoy.fecha === hoy) return guiaHoy.temas;
    const vistos = MODULOS.filter((m) => m.desde <= hoy && !m.optativo).flatMap((m) => m.practica || []).filter((c) => conEjercicios.includes(c));
    const mods = vistos.length ? vistos.slice(-2) : ["M1"];
    return X.TEMAS.filter((t) => mods.includes(t.modulo)).map((t) => t.id);
  }
  function reto() {
    const r = X.azar("reto" + hoy), base = r.mezcla(temasDelReto());
    const lista = [0, 0, 1, 1, 2].map((n, i) => X.crear(base[i % base.length], n, `reto${hoy}-${i}`));
    const res = [];
    const paso = () => {
      const i = res.length;
      if (i === 5) return fin(res);
      retoCaja.innerHTML = `<p><b>Pregunta ${i + 1} de 5</b> ${res.map((b) => (b ? "🟩" : "🟥")).join("")}</p><div></div>`;
      pregunta(retoCaja.lastElementChild, lista[i], (bien, sal) => { res.push(bien); sal.append(boton(i === 4 ? "Ver mi resultado →" : "Siguiente →", paso)); });
    };
    paso();
  }
  function fin(res) {
    const ok = res.filter(Boolean).length;
    if (!avance.retos[hoy]) { avance.retos[hoy] = res.map(Number); guardar(); }
    const guardado = avance.retos[hoy], cuadros = guardado.map((b) => (b ? "🟩" : "🟥")).join("");
    const total = Object.keys(avance.retos).length, puntos = guardado.filter(Boolean).length;
    const texto = `∫ Mathconomía · Reto del ${hoy.split("-").reverse().slice(0, 2).join("/")}\n${cuadros} ${puntos}/5\n${location.href.split(/[?#]/)[0]}#reto`;
    const gif = puntos >= 3 ? "diag_celebra" : "diag_animo";
    retoCaja.innerHTML = `<p class="centro"><img src="img/gifs/${gif}.svg" alt="" width="130" height="130"><br><b class="pr-grande">${cuadros} ${puntos}/5</b><br>Retos completados: ${total}. ${ok !== puntos ? "Cuenta tu primer intento de hoy." : "¡Vuelve mañana por otro!"}</p><p class="centro pr-acciones"></p><textarea class="pr-copia" rows="3" readonly aria-label="Resultado para compartir"></textarea>`;
    $("textarea", retoCaja).value = texto;
    const acc = $(".pr-acciones", retoCaja);
    const copiar = boton("📋 Copiar para el Discord", () => {
      const t = $("textarea", retoCaja); t.select();
      const listo = () => (copiar.textContent = "✔ Copiado: pégalo en #reto-del-día");
      if (navigator.clipboard) navigator.clipboard.writeText(texto).then(listo, () => { copiar.textContent = "Copia el texto de abajo"; });
      else copiar.textContent = "Copia el texto de abajo";
    });
    acc.append(copiar, " ", boton("🔁 Repetir", reto));
  }
  if (Array.isArray(avance.retos[hoy])) fin(avance.retos[hoy].map(Boolean));
  else { retoCaja.innerHTML = '<p class="centro"></p>'; const b = boton("⚡ Empezar el reto de hoy", reto); b.classList.add("boton-retro"); retoCaja.firstElementChild.append(b); }

  // ---- Gimnasio ----
  const sel = $("#gm-tema"), niv = $("#gm-nivel");
  sel.innerHTML = conEjercicios.map((m) => `<optgroup label="${m}">${X.TEMAS.filter((t) => t.modulo === m).map((t) => `<option value="${t.id}">${m} · ${t.titulo}</option>`).join("")}</optgroup>`).join("");
  let racha = 0, hechos = 0;
  function nuevoGm() {
    const id = sel.value, n = Number(niv.value);
    pregunta($("#gm-caja"), X.crear(id, n, alAzar()), (bien, sal) => {
      hechos++; racha = bien ? racha + 1 : 0;
      if (bien) { const k = id + n; avance.medallas[k] = (avance.medallas[k] || 0) + 1; guardar(); progreso(); }
      const sube = bien && racha >= 3 && n < 2;
      $("#gm-marcador").textContent = `Resueltos: ${hechos} · Racha: ${racha}${racha >= 3 ? " 🔥" : ""}${sube ? " · ¡Ya puedes subir de nivel!" : ""}`;
      const b = boton("Otro ejercicio →", nuevoGm);
      sal.append(b);
      if (sube) sal.append(" ", boton("Subir de nivel ⬆", () => { niv.value = n + 1; racha = 0; nuevoGm(); }));
      b.focus({ preventScroll: true });
    });
  }
  function progreso() {
    const m = (id, n) => { const c = avance.medallas[id + n] || 0; return c >= 3 ? ["🥉", "🥈", "🥇"][n] : `${c}/3`; };
    $("#gm-progreso").innerHTML = `<tr><th>Tema</th>${NIVEL.map((x) => `<th>${x.split(" ")[0]}<span class="ocultar-movil"> ${x.split(" ")[1]}</span></th>`).join("")}</tr>` + X.TEMAS.map((t) => `<tr><td>${t.modulo} · ${t.titulo}</td>${[0, 1, 2].map((n) => `<td>${m(t.id, n)}</td>`).join("")}</tr>`).join("");
  }
  sel.onchange = niv.onchange = () => { racha = 0; nuevoGm(); };
  nuevoGm(); progreso();

  // ---- Laboratorio 1: balanza ----
  (function () {
    const caja = $("#lab-balanza"); let a, b, c, d, x, jug;
    const lado = (n, u) => `${'<span class="bl-x">x</span>'.repeat(n)}${'<span class="bl-1">1</span>'.repeat(u)}` || "<i>vacío</i>";
    const ec = (n, u) => [n ? (n === 1 ? "x" : n + "x") : "", u ? String(u) : ""].filter(Boolean).join(" + ") || "0";
    function nueva() { x = 1 + Math.floor(Math.random() * 5); c = Math.floor(Math.random() * 3); a = c + 1 + Math.floor(Math.random() * 3); b = Math.floor(Math.random() * 5) + 1; d = (a - c) * x + b; jug = 0; ver(); }
    function ver(msg = "") {
      const listo = a === 1 && b === 0 && c === 0;
      caja.innerHTML = `<h3 class="sin-margen">⚖️ La balanza de las ecuaciones</h3>
        <p><b>Misión:</b> deja una sola x en el platillo izquierdo. Todo lo que hagas de un lado se hace también del otro.</p>
        <p class="pr-enunciado centro">${ec(a, b)} = ${ec(c, d)}</p>
        <div class="bl"><div>${lado(a, b)}</div><div>${lado(c, d)}</div></div>
        <p class="centro pr-acciones"></p><p class="centro" role="status">${listo ? `🎉 ¡Descubierto! <b>x = ${d}</b> en ${jug} ${jug === 1 ? "jugada" : "jugadas"}.` : msg || "Jugadas: " + jug}</p>`;
      const acc = $(".pr-acciones", caja);
      const op = (t, puede, f, no) => acc.append(boton(t, () => { if (puede()) { f(); jug++; ver(); } else ver(no); }), " ");
      if (!listo) {
        op("Quitar un 1 de cada lado", () => b > 0 && d > 0, () => { b--; d--; }, "No hay un 1 en los dos lados.");
        op("Quitar una x de cada lado", () => a > 0 && c > 0, () => { a--; c--; }, "No hay una x en los dos lados.");
        op(`Repartir entre ${a}`, () => a > 1 && b === 0 && c === 0 && d % a === 0, () => { d /= a; a = 1; }, "Para repartir, a la izquierda solo debe haber x y a la derecha solo unos.");
      }
      acc.append(boton("Otra ecuación", nueva));
    }
    nueva();
  })();

  // ---- Laboratorio 2: fracciones ----
  (function () {
    const caja = $("#lab-fracciones"), mcd = (p, q) => (q ? mcd(q, p % q) : p); let p, q, s, t;
    const barra = (n, d, cl) => `<div class="fb" role="img" aria-label="${n} de ${d} partes">${Array.from({ length: d }, (_, i) => `<i class="${i < n ? cl : ""}"></i>`).join("")}</div>`;
    function nueva() { do { q = 2 + Math.floor(Math.random() * 5); t = 2 + Math.floor(Math.random() * 5); } while (q === t); p = 1 + Math.floor(Math.random() * (q - 1)); s = 1 + Math.floor(Math.random() * (t - 1)); if (p / q + s / t > 1) return nueva(); ver(1); }
    function ver(k) {
      const m = (q * t) / mcd(q, t), vale = k % q === 0 && k % t === 0, A = (p * k) / q, B = (s * k) / t;
      caja.innerHTML = `<h3 class="sin-margen">🍫 El chocolate de las fracciones</h3>
        <p><b>Misión:</b> suma ${p}/${q} + ${s}/${t}. Corta los dos chocolates en el mismo número de trozos, hasta que las partes pintadas calcen justo.</p>
        <p>${p}/${q}</p>${barra(p, q, "a")}<p>${s}/${t}</p>${barra(s, t, "b")}
        <p><label>Cortar en <input type="range" min="1" max="${m}" value="${k}"> <b>${k}</b> trozos</label></p>
        <div class="fb">${Array.from({ length: k }, (_, i) => `<i class="${vale ? (i < A ? "a" : i < A + B ? "b" : "") : ""}"></i>`).join("")}</div>
        <p role="status">${vale ? `🎉 ¡Calzan! ${A}/${k} + ${B}/${k} = <b>${A + B}/${k}</b>${mcd(A + B, k) > 1 ? ` = <b>${A + B === k ? 1 : `${(A + B) / mcd(A + B, k)}/${k / mcd(A + B, k)}`}</b>` : ""}` : `Con ${k} ${k === 1 ? "trozo" : "trozos"} no calzan las dos. Prueba otro número.`}</p>`;
      const ra = $("input", caja); ra.oninput = () => { const v = Number(ra.value); ver(v); $("input", caja).focus(); };
      caja.append(boton("Otra suma", nueva));
    }
    nueva();
  })();

  // ---- Plano cartesiano para los laboratorios 3 y 4 ----
  const LIM = 10, px = (v) => 160 + v * 15, py = (v) => 160 - v * 15;
  const plano = (dentro) => `<svg class="pl" viewBox="0 0 320 320" role="img" aria-label="Plano cartesiano de −10 a 10">
    ${Array.from({ length: 21 }, (_, i) => i - LIM).map((i) => `<path d="M${px(i)} 10V310M10 ${py(i)}H310" stroke="${i ? "#ddd" : "#000"}" stroke-width="${i ? 0.7 : 1.4}"/>${i && i % 5 === 0 ? `<text x="${px(i)}" y="173" text-anchor="middle">${X.N(i)}</text><text x="153" y="${py(i) + 4}" text-anchor="end">${X.N(i)}</text>` : ""}`).join("")}${dentro}</svg>`;
  function laboratorio(caja, cfg) {
    let meta = cfg.meta(), v = cfg.inicio();
    caja.innerHTML = `<h3 class="sin-margen">${cfg.titulo}</h3><p class="lb-mision"></p><div class="lb"><div class="lb-plano"></div><div><p class="pr-enunciado lb-ec"></p>
      ${cfg.ctrl.map((c, i) => `<p><label>${c.n} = <b></b><br><input type="range" min="${c.min}" max="${c.max}" step="${c.paso || 1}" data-i="${i}"></label></p>`).join("")}<p class="lb-msg" role="status"></p></div></div>`;
    const rangos = [...caja.querySelectorAll("input")];
    const ver = () => {
      rangos.forEach((r, i) => { r.value = v[i]; r.parentElement.querySelector("b").textContent = X.N(v[i]); });
      $(".lb-mision", caja).innerHTML = "<b>Misión:</b> " + cfg.mision(meta);
      $(".lb-plano", caja).innerHTML = plano(cfg.dibujo(v, meta));
      $(".lb-ec", caja).innerHTML = cfg.ec(v);
      $(".lb-msg", caja).innerHTML = cfg.logrado(v, meta) ? "🎉 <b>¡Misión cumplida!</b> " + cfg.leccion : cfg.dato(v);
    };
    rangos.forEach((r) => (r.oninput = () => { v[r.dataset.i] = Number(r.value); ver(); }));
    caja.append(boton("Otra misión", () => { meta = cfg.meta(); v = cfg.inicio(); ver(); }));
    ver();
  }
  const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const con = (k) => (k ? ` ${k < 0 ? "−" : "+"} ${X.N(Math.abs(k))}` : "");
  const por = (k, l) => (k === 0 ? "" : k === 1 ? l : k === -1 ? "−" + l : X.N(k) + l);

  laboratorio($("#lab-recta"), {
    titulo: "🎯 Cazador de rectas", inicio: () => [0, 0],
    ctrl: [{ n: "Pendiente m", min: -4, max: 4, paso: 0.5 }, { n: "Corte b", min: -8, max: 8 }],
    meta: () => { let m, b, h; do { m = ent(-3, 3); b = ent(-5, 5); h = ent(1, 3); } while (m === 0 || Math.abs(m * h + b) > 9 || Math.abs(b - m * h) > 9); return { m, b, h }; },
    mision: () => "haz que la recta pase por los dos puntos rojos.",
    ec: ([m, b]) => `y = ${m ? por(m, "x") + con(b) : X.N(b)}`,
    dibujo: ([m, b], t) => `<clipPath id="cr"><rect x="10" y="10" width="300" height="300"/></clipPath><line clip-path="url(#cr)" x1="${px(-10)}" x2="${px(10)}" y1="${py(-10 * m + b)}" y2="${py(10 * m + b)}" stroke="#000080" stroke-width="3"/>${[-t.h, t.h].map((x) => `<circle cx="${px(x)}" cy="${py(t.m * x + t.b)}" r="6" fill="#c00"/>`).join("")}`,
    logrado: ([m, b], t) => m === t.m && b === t.b,
    dato: ([m]) => (m ? `Por cada paso a la derecha, la recta ${m > 0 ? "sube" : "baja"} ${X.N(Math.abs(m))}.` : "Con pendiente 0 la recta es horizontal."),
    leccion: "m decide la inclinación y b, la altura al cruzar el eje y.",
  });
  laboratorio($("#lab-parabola"), {
    titulo: "🌉 Constructor de parábolas", inicio: () => [1, 0, 0],
    ctrl: [{ n: "Abertura a", min: -3, max: 3, paso: 0.5 }, { n: "Vértice h", min: -7, max: 7 }, { n: "Altura k", min: -8, max: 8 }],
    meta: () => ({ h: ent(-5, 5) || 2, k: ent(-6, 6), s: Math.random() < 0.5 ? 1 : -1 }),
    mision: (t) => `lleva el vértice al punto rojo (${X.N(t.h)}, ${X.N(t.k)}) y haz que la curva abra hacia ${t.s > 0 ? "arriba" : "abajo"}.`,
    ec: ([a, h, k]) => (a ? `y = ${por(a, "")}${h ? `(x${con(-h)})²` : "x²"}${con(k)}` : `y = ${X.N(k)}`),
    dibujo: ([a, h, k], t) => { const pts = []; for (let x = -10; x <= 10.001; x += 0.2) pts.push(`${px(x).toFixed(1)},${Math.max(-2000, Math.min(2000, py(a * (x - h) ** 2 + k))).toFixed(1)}`); return `<clipPath id="cp"><rect x="10" y="10" width="300" height="300"/></clipPath><polyline clip-path="url(#cp)" points="${pts.join(" ")}" fill="none" stroke="#000080" stroke-width="3"/><circle cx="${px(t.h)}" cy="${py(t.k)}" r="6" fill="#c00"/><circle cx="${px(h)}" cy="${py(k)}" r="4" fill="#2bc4a8" stroke="#000"/>`; },
    logrado: ([a, h, k], t) => a * t.s > 0 && h === t.h && k === t.k,
    dato: ([a]) => (a ? (a > 0 ? "Abre hacia arriba: el vértice es el punto más bajo." : "Abre hacia abajo: el vértice es el punto más alto.") : "Con a = 0 ya no es una parábola."),
    leccion: "El signo de a decide si el vértice es un mínimo o un máximo.",
  });

  // ---- Detective ----
  (function () {
    const caja = $("#det-caja"), orden = X.azar(alAzar()).mezcla(DETECTIVE); let i = 0, ok = 0;
    function ver() {
      if (i === orden.length) { caja.innerHTML = `<p class="centro pr-grande">🕵️ Caso cerrado: ${ok} de ${orden.length}</p>`; caja.append(boton("Empezar de nuevo", () => { i = ok = 0; ver(); })); return; }
      const c = orden[i];
      caja.innerHTML = `<p><b>Caso ${i + 1} de ${orden.length}:</b> ${c.t.replace(/</g, "&lt;")}</p><div class="det"></div><div role="status"></div>`;
      c.pasos.forEach((p, k) => {
        if (!k) { const e = document.createElement("div"); e.textContent = p; e.className = "det-ini"; $(".det", caja).append(e); return; }
        const b = document.createElement("button"); b.type = "button"; b.textContent = p; b.dataset.k = k; $(".det", caja).append(b);
      });
      $(".det", caja).onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const bien = Number(b.dataset.k) === c.mal; if (bien) ok++;
        caja.querySelectorAll(".det button").forEach((z) => { z.disabled = true; if (Number(z.dataset.k) === c.mal) z.classList.add("det-mal"); });
        caja.lastElementChild.innerHTML = `<p class="${bien ? "pr-bien" : "pr-mal"}">${bien ? "✅ ¡Lo atrapaste!" : "❌ El error está en el paso marcado."} ${c.por.replace(/</g, "&lt;")}</p>`;
        caja.lastElementChild.append(boton("Siguiente caso →", () => { i++; ver(); }));
      };
    }
    ver();
  })();

  // ---- Banco imprimible ----
  const bm = $("#bc-modulo"), bh = $("#bc-hoja");
  bm.innerHTML = conEjercicios.map((m) => `<option value="${m}">${m} · ${MODULOS.find((x) => x.codigo === m)?.titulo || ""}</option>`).join("");
  function banco() {
    const n = Math.min(99, Math.max(1, parseInt(bh.value, 10) || 1)), ts = X.TEMAS.filter((t) => t.modulo === bm.value), cuenta = {};
    const l = [0, 1, 2].flatMap((nv) => Array.from({ length: 5 }, (_, i) => { const t = ts[(i + nv * 5 + n) % ts.length], k = t.id + nv; cuenta[k] = (cuenta[k] || 0) + 1; return { nv, e: X.crear(t.id, nv, `banco-${bm.value}-${n}-${k}-${cuenta[k]}`) }; }));
    $("#bc-caja").innerHTML = `<h3 class="sin-margen">Mathconomía · ${bm.selectedOptions[0].textContent} · Hoja ${n}</h3><ol class="bc">${l.map(({ nv, e }) => `<li><span class="chico">${NIVEL[nv].split(" ")[0]}</span> ${e.t}${e.ops ? `<br><span class="chico">${e.ops.map((o, k) => `${"abcd"[k]}) ${o}`).join(" &nbsp; ")}</span>` : ""}</li>`).join("")}</ol>
      <details><summary><b>Respuestas</b></summary><ol class="bc-r">${l.map(({ e }) => `<li>${e.ops ? `${"abcd"[e.ok]}) ${e.ops[e.ok]}` : e.d}</li>`).join("")}</ol></details>`;
  }
  bm.onchange = bh.oninput = banco;
  let abiertas = false;
  addEventListener("beforeprint", () => { const d = $("#bc-caja details"); abiertas = d.open; d.open = true; });
  addEventListener("afterprint", () => { $("#bc-caja details").open = abiertas; });
  $("#bc-imprimir").onclick = () => window.print();
  banco();
})();
