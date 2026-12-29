// Diagnóstico de entrada: dibuja las preguntas, corrige, muestra el resultado
// y envía el puntaje al Google Form de SITIO.diagnostico (si está conectado).
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NOSE = "Aún no lo sé";
  const cfg = SITIO.diagnostico || {};
  const form = $("#form-diag");

  // Preguntas
  let n = 0;
  $("#dg-preguntas").innerHTML = DIAGNOSTICO.map((sec) => `
    <fieldset class="diag-seccion" id="sec-${sec.id}">
      <legend>${esc(sec.titulo)}</legend>
      <p class="chico">${esc(sec.descripcion)}</p>
      ${sec.preguntas.map((p, j) => { n++; return `
        <div class="diag-pregunta" id="q-${sec.id}-${j}">
          <p><span class="nivel nivel-${j}">${esc(p.nivel)}</span> <b>${n}.</b> ${esc(p.texto)}</p>
          ${p.opciones.concat([NOSE]).map((op, k) => `
            <label class="diag-op"><input type="radio" name="${sec.id}-${j}" value="${k}"> ${esc(op)}</label>`).join("")}
        </div>`; }).join("")}
    </fieldset>`).join("");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $("#dg-mensaje");
    const nombre = $("#dg-nombre"), discord = $("#dg-discord"), correo = $("#dg-correo");
    for (const el of [nombre, discord, correo]) {
      if (!el.value.trim() || !el.checkValidity()) { msg.className = "centro av-mensaje error"; msg.textContent = "Completa tus datos (revisa el correo)."; el.focus(); return; }
    }
    const faltan = [];
    DIAGNOSTICO.forEach((sec) => sec.preguntas.forEach((p, j) => { if (!form.querySelector(`input[name="${sec.id}-${j}"]:checked`)) faltan.push(`${sec.id}-${j}`); }));
    if (faltan.length) {
      msg.className = "centro av-mensaje error";
      msg.textContent = `Te faltan ${faltan.length} pregunta(s). Si no sabes, elige «${NOSE}».`;
      document.getElementById("q-" + faltan[0]).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Corrección
    let total = 0;
    const porModulo = {}, letras = [];
    const detalle = DIAGNOSTICO.map((sec) => {
      porModulo[sec.id] = 0;
      const filas = sec.preguntas.map((p, j) => {
        const k = Number(form.querySelector(`input[name="${sec.id}-${j}"]:checked`).value);
        const ok = k === p.correcta;
        if (ok) { total++; porModulo[sec.id]++; }
        letras.push(k === p.opciones.length ? "?" : "abcd"[k]);
        const tuya = k === p.opciones.length ? NOSE : p.opciones[k];
        return `<li class="${ok ? "bien" : "mal"}">${ok ? "✅" : "❌"} <b>[${esc(p.nivel)}]</b> ${esc(p.texto)}<br>
          <span class="chico">Tu respuesta: ${esc(tuya)}${ok ? "" : ` · Correcta: <b>${esc(p.opciones[p.correcta])}</b>`}<br>💡 ${esc(p.explicacion)}</span></li>`;
      }).join("");
      return `<h3>${esc(sec.titulo)} · ${porModulo[sec.id]}/${sec.preguntas.length}</h3><ul class="diag-detalle">${filas}</ul>`;
    }).join("");

    const umbral = cfg.umbralDirectoM3 || 4;
    const base = porModulo.M1 + porModulo.M2;
    const ruta = base >= umbral
      ? `Dominas bien los fundamentos (M1 y M2: ${base}/6). Puedes avanzar a tu ritmo y, si quieres, unirte directo desde el <b>M3</b> el 11 de enero.`
      : `Te conviene la <b>semana de bases</b>, del 4 al 8 de enero (M1 y M2: ${base}/6). ¡Para eso está! Empieza hoy en el <a href="practica.html">Centro de práctica</a>.`;
    const barras = DIAGNOSTICO.map((s) => `<tr><td><b>${s.id}</b></td><td><span class="diag-barra"><i style="width:${(porModulo[s.id] / s.preguntas.length) * 100}%"></i></span></td><td>${porModulo[s.id]}/${s.preguntas.length}</td></tr>`).join("");

    const pct = total / 24;
    const gif = pct > 0.5 ? ["diag_celebra", "¡Genial!"] : pct > 0.1 ? ["diag_animo", "¡Sigue así, vas bien!"] : ["diag_sorpresa", "¡No te preocupes, te ayudaremos!"];

    form.hidden = true;
    const res = $("#dg-resultado");
    res.hidden = false;
    res.innerHTML = `
      <h2>🏆 Tu resultado, ${esc(nombre.value.trim())}</h2>
      <p class="centro"><img src="img/gifs/${gif[0]}.svg" alt="${gif[1]}" width="200" height="200"></p>
      <div class="cuadro-aviso"><span class="num">${total} / 24</span>${ruta}</div>
      <table class="tabla diag-resumen">${barras}</table>
      <p class="chico centro" id="dg-envio"></p>
      <p class="centro">Comparte tu puntaje en el canal <b>#diagnóstico</b> del <a href="${esc(SITIO.discord)}" target="_blank" rel="noopener">Discord</a> y mira el <a href="material.html">material del curso</a>.</p>
      <h2>📖 Respuestas y explicaciones</h2>
      ${detalle}`;
    window.scrollTo({ top: res.offsetTop - 10, behavior: "smooth" });

    // Envío al Google Form (no bloquea el resultado)
    const c = cfg.campos || {};
    const aviso = $("#dg-envio");
    if (!cfg.envio || !c.nombre) { aviso.textContent = "(Tu resultado no se guardó: el registro aún no está conectado. Haz captura de pantalla.)"; return; }
    const datos = new URLSearchParams();
    datos.append(c.nombre, nombre.value.trim());
    datos.append(c.discord, discord.value.trim());
    datos.append(c.correo, correo.value.trim());
    datos.append(c.puntaje, String(total));
    datos.append(c.modulos, DIAGNOSTICO.map((s) => `${s.id}:${porModulo[s.id]}`).join(" "));
    datos.append(c.respuestas, letras.join(""));
    fetch(cfg.envio, { method: "POST", mode: "no-cors", body: datos })
      .then(() => { aviso.textContent = "✔ Tu resultado quedó registrado."; })
      .catch(() => { aviso.textContent = "No se pudo registrar tu resultado. Haz captura de pantalla y súbela a #diagnóstico."; });
  });
})();
