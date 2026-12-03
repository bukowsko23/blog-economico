// Dibuja el cronograma, el material y la tarjeta "esta semana" a partir de contenido.js.
// Normalmente no hace falta editar este archivo.

(function () {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Nombre y enlaces de Discord
  document.querySelectorAll("[data-nombre]").forEach((el) => (el.textContent = SITIO.nombre));
  document.querySelectorAll("[data-discord]").forEach((el) => (el.href = SITIO.discord));
  document.title = SITIO.nombre + " · Matemáticas para Economía";

  // Fecha de hoy en Bolivia (UTC-4), como AAAA-MM-DD
  const hoy = new Date(Date.now() - 4 * 3600 * 1000).toISOString().slice(0, 10);
  const estado = (m) => (hoy < m.desde ? "proximo" : hoy > m.hasta ? "pasado" : "actual");

  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const fechaLarga = (iso) => { const [, mm, dd] = iso.split("-").map(Number); return dd + " de " + MESES[mm - 1]; };

  const ICONOS = { pdf: "PDF", video: "Video", ejercicios: "Ejercicios", enlace: "Enlace" };

  // Cronograma
  $("#cronograma-fases").innerHTML = FASES.map((f) => {
    const filas = MODULOS.filter((m) => m.fase === f.id).map((m) => `
      <tr class="fila-${estado(m)}">
        <td class="col-fecha">${esc(m.fechas)}</td>
        <td><span class="codigo">${esc(m.codigo)}</span> ${esc(m.titulo)}${estado(m) === "actual" ? ' <span class="ahora">Ahora</span>' : ""}</td>
        <td class="col-aplic">${esc(m.aplicacion)}</td>
        <td class="col-ref">${esc(m.chiang)}</td>
        <td class="col-horas">${m.horas} h</td>
      </tr>`).join("");
    return `
      <div class="fase">
        <div class="fase-cabecera">
          <h3>${esc(f.nombre)}</h3>
          <span class="fase-fechas">${esc(f.fechas)}</span>
        </div>
        <p class="fase-desc">${esc(f.descripcion)}</p>
        <div class="tabla-envoltura">
          <table>
            <thead><tr><th>Fechas</th><th>Módulo</th><th class="col-aplic">Aplicación económica</th><th class="col-ref">Chiang</th><th class="col-horas">Horas</th></tr></thead>
            <tbody>${filas}</tbody>
          </table>
        </div>
      </div>`;
  }).join("");

  // Material
  $("#lista-material").innerHTML = MODULOS.map((m) => {
    const lista = m.material.length
      ? `<ul class="material">${m.material.map((r) => `
          <li><a href="${esc(r.url)}" target="_blank" rel="noopener"><span class="tipo tipo-${esc(r.tipo || "enlace")}">${esc(ICONOS[r.tipo] || "Enlace")}</span>${esc(r.titulo)}</a></li>`).join("")}</ul>`
      : `<p class="pronto">Disponible desde el ${fechaLarga(m.desde)}.</p>`;
    return `
      <article class="modulo modulo-${estado(m)}" id="mod-${esc(m.id)}">
        <header>
          <span class="codigo">${esc(m.codigo)}</span>
          <div>
            <h3>${esc(m.titulo)}</h3>
            <p class="meta">${esc(m.fechas)} · ${m.horas} h · ${esc(m.chiang)}</p>
          </div>
        </header>
        <p class="contenidos">${esc(m.contenidos)}</p>
        <p class="caf"><strong>CAF:</strong> ${esc(m.caf)}</p>
        ${lista}
      </article>`;
  }).join("");

  // Tarjeta "esta semana"
  const actual = MODULOS.filter((m) => m.codigo !== "D").find((m) => estado(m) === "actual");
  const siguiente = MODULOS.find((m) => hoy < m.desde);
  const tarjeta = $("#esta-semana");
  if (hoy < SITIO.inicio) {
    const dias = Math.ceil((new Date(SITIO.inicio) - new Date(hoy)) / 86400000);
    tarjeta.innerHTML = `
      <p class="sobre">Faltan</p>
      <p class="grande">${dias} ${dias === 1 ? "día" : "días"}</p>
      <p>para empezar. Únete al Discord y crea tu cuenta en CAF para estar listo el 21 de diciembre.</p>`;
  } else if (actual) {
    tarjeta.innerHTML = `
      <p class="sobre">Esta semana</p>
      <p class="grande">${esc(actual.codigo)} · ${esc(actual.titulo)}</p>
      <p>${esc(actual.fechas)} · ${esc(actual.chiang)}</p>
      <a class="boton boton-secundario" href="#mod-${esc(actual.id)}">Ir al material</a>`;
  } else if (siguiente) {
    tarjeta.innerHTML = `
      <p class="sobre">Próximo módulo</p>
      <p class="grande">${esc(siguiente.codigo)} · ${esc(siguiente.titulo)}</p>
      <p>Desde el ${esc(siguiente.fechas)}</p>`;
  } else {
    tarjeta.innerHTML = `
      <p class="sobre">Curso finalizado</p>
      <p class="grande">¡Gracias por participar!</p>
      <p>Todo el material sigue disponible abajo.</p>`;
  }
})();
