// Dibuja el letrero, el cronograma, el material y los contadores a partir de contenido.js.
// Normalmente no hace falta editar este archivo.

(function () {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Nombre, lema y enlaces de Discord
  document.querySelectorAll("[data-nombre]").forEach((el) => (el.textContent = SITIO.nombre));
  document.querySelectorAll("[data-corto]").forEach((el) => (el.textContent = SITIO.nombreCorto || ""));
  document.querySelectorAll("[data-lema]").forEach((el) => (el.textContent = SITIO.lema));
  const enMaterial = !!$("#tabla-material") && !$("#cronograma-fases");
  $("#actualizado").textContent = SITIO.actualizado || "";

  // Letrero
  $("#letrero").textContent = (SITIO.novedades || []).join("   ★   ");

  // Fechas (hora de Bolivia, UTC-4)
  const hoy = new Date(Date.now() - 4 * 3600 * 1000).toISOString().slice(0, 10);
  const estado = (m) => (hoy < m.desde ? "proximo" : hoy > m.hasta ? "pasado" : "actual");
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const fechaLarga = (iso) => { const [, mm, dd] = iso.split("-").map(Number); return dd + " de " + MESES[mm - 1]; };
  const dias = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

  // Discord: antes de la fecha de apertura, los botones avisan que abre el 18 de diciembre
  const discordAbierto = !SITIO.discordAbre || hoy >= SITIO.discordAbre;
  const aperturaDiscord = SITIO.discordAbre ? fechaLarga(SITIO.discordAbre) : "";
  document.querySelectorAll("[data-discord]").forEach((el) => {
    if (discordAbierto) { el.href = SITIO.discord; return; }
    el.removeAttribute("href");
    el.removeAttribute("target");
    el.classList.add("discord-pronto");
    el.title = "El Discord abre el " + aperturaDiscord;
    const img = el.querySelector("img");
    if (img) { img.src = img.src.replace("discord.svg", "discord_pronto.svg"); img.alt = "El Discord abre el " + aperturaDiscord; img.width = 140; img.height = 64; }
    else if (el.textContent.trim() === "Discord") el.textContent = "Discord (abre el " + aperturaDiscord + ")";
  });

  // Cronograma: una tabla por fase (solo en el inicio)
  if ($("#cronograma-fases")) $("#cronograma-fases").innerHTML = FASES.map((f) => {
    const filas = MODULOS.filter((m) => m.fase === f.id).map((m) => `
      <tr class="${estado(m)}">
        <td>${esc(m.fechas)}</td>
        <td><b>${esc(m.codigo)}. ${esc(m.titulo)}</b>${m.optativo ? ' <span class="optativo">OPTATIVO</span>' : ""}${estado(m) === "actual" ? ' <span class="nuevo">¡AHORA!</span>' : ""}<br><span class="chico">${esc(m.contenidos)}</span></td>
        <td class="chico ocultar-movil">${esc(m.aplicacion)}</td>
        <td class="chico ocultar-movil">${esc(m.chiang)}</td>
        <td class="chico">${m.caf ? esc(m.caf) : "—"}</td>
        <td>${m.horas}&nbsp;h</td>
      </tr>`).join("");
    return `
      <h3>${esc(f.nombre)} <small>(${esc(f.fechas)})</small></h3>
      <p class="chico">${esc(f.descripcion)}</p>
      <div class="tabla-envoltura"><table class="tabla">
        <tr><th>Fechas</th><th>Módulo y contenidos</th><th class="ocultar-movil">Aplicación económica</th><th class="ocultar-movil">Chiang</th><th>CAF</th><th>Horas</th></tr>
        ${filas}
      </table></div>`;
  }).join("");

  // Material
  const TIPOS = { pdf: "📄", video: "🎬", ejercicios: "✏️", enlace: "🔗" };
  const filasMaterial = FASES.map((f) => {
    const mods = MODULOS.filter((m) => m.fase === f.id).map((m) => {
      const celda = m.material.length
        ? `<ul class="material-lista">${m.material.map((r) => `
            <li>${TIPOS[r.tipo] || "🔗"} <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.titulo)}</a>${r.nuevo ? ' <span class="nuevo">NEW!</span>' : ""}</li>`).join("")}</ul>`
        : `<span class="gris">en preparación · disponible desde el ${fechaLarga(m.desde)}</span>`;
      return `<tr class="${estado(m)}" id="mod-${esc(m.id)}">
        <td><b>${esc(m.codigo)}. ${esc(m.titulo)}</b>${m.optativo ? ' <span class="optativo">OPTATIVO</span>' : ""}<br><span class="chico">${esc(m.fechas)}${m.caf ? " · CAF: " + esc(m.caf) : ""}</span></td>
        <td>${celda}</td></tr>`;
    }).join("");
    return `<tr class="fase"><td colspan="2">${esc(f.nombre)} · ${esc(f.fechas)}</td></tr>${mods}`;
  }).join("");
  if ($("#tabla-material")) $("#tabla-material").innerHTML = `<tr><th>Módulo</th><th>Material</th></tr>${filasMaterial}`;
  // El letrero de "en construcción" se oculta en cuanto haya algún material
  if ($("#aviso-construccion") && MODULOS.some((m) => m.material.length)) $("#aviso-construccion").hidden = true;

  // Cuadro de aviso y contador del pie
  const actual = MODULOS.filter((m) => m.codigo !== "D").find((m) => estado(m) === "actual");
  const aviso = $("#contador-curso");
  let contador;
  if (hoy < SITIO.inicio) {
    const n = dias(hoy, SITIO.inicio);
    aviso.innerHTML = `⏳ Faltan <span class="num">${n} ${n === 1 ? "día" : "días"}</span> para empezar. ${discordAbierto ? '¡Únete al <a href="' + esc(SITIO.discord) + '" target="_blank" rel="noopener">Discord</a> para no perderte nada!' : 'El Discord abre ese mismo día.'}`;
    contador = `Faltan <span class="contador">${String(n).padStart(6, "0")}</span> días para el inicio del curso`;
  } else if (hoy <= SITIO.fin) {
    const n = dias(SITIO.inicio, hoy) + 1;
    aviso.innerHTML = actual
      ? `📌 Esta semana: <span class="num">${esc(actual.codigo)}. ${esc(actual.titulo)}</span> <a href="${enMaterial ? "" : "material.html"}#mod-${esc(actual.id)}">Ir al material</a>`
      : `📌 Día ${n} del curso. Revisa el <a href="index.html#cronograma">cronograma</a>.`;
    contador = `Hoy es el día <span class="contador">${String(n).padStart(6, "0")}</span> del curso`;
  } else {
    aviso.innerHTML = `🎉 <span class="num">¡Curso finalizado!</span> Todo el material sigue disponible en la <a href="material.html">página de material</a>.`;
    contador = `Curso finalizado · <span class="contador">${String(MODULOS.length - 2).padStart(6, "0")}</span> módulos completados`;
  }
  $("#contador").innerHTML = contador;

  // Rastro de estrellitas que sigue al cursor (solo con mouse y sin "reducir movimiento")
  const tranquilo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conMouse = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!tranquilo && conMouse) {
    const SIMBOLOS = ["★", "✦", "∫", "∑", "π", "✧"];
    const COLORES = ["#ffc94a", "#2bc4a8", "#ff2a2a", "#000080"];
    let ultimo = 0;
    document.addEventListener("mousemove", (e) => {
      const ahora = Date.now();
      if (ahora - ultimo < 45) return;
      ultimo = ahora;
      const st = document.createElement("span");
      st.className = "estrella";
      st.textContent = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
      st.style.left = e.pageX + "px";
      st.style.top = e.pageY + "px";
      st.style.color = COLORES[Math.floor(Math.random() * COLORES.length)];
      document.body.appendChild(st);
      setTimeout(() => st.remove(), 900);
    });
  }
})();
