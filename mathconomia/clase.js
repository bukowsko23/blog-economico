// Clase en vivo: diapositivas en PDF, una a la vez, con láser, lápiz, resaltador y goma.
// Las anotaciones se guardan en localStorage y se pueden descargar dentro del PDF.
import * as pdfjsLib from "./vendor/pdf.min.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.mjs";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CLASES = SITIO.clases || [];

$("#lista-clases").innerHTML = "<tr><th>Fecha</th><th>Clase</th><th></th></tr>" + CLASES.map((c, i) =>
  `<tr><td>${esc(c.fecha)}</td><td><b>${esc(c.titulo)}</b></td><td><button class="boton-retro" data-abrir="${i}">▶ Empezar</button> <a href="${esc(c.pdf)}" download>PDF</a></td></tr>`).join("");

let pdf, bytes, clase, pag = 1, total = 1, tool = "lapiz", color = "#d00000";
let trazos = {};                      // { pagina: [ {t, c, w, p:[[x,y],...]} ] } en coordenadas 0..1
const cPdf = $("#c-pdf"), cTinta = $("#c-tinta"), cLaser = $("#c-laser");
const xT = cTinta.getContext("2d"), xL = cLaser.getContext("2d");
const clave = () => "mathconomia-clase-" + clase.id;
const guardarLocal = () => { try { localStorage.setItem(clave(), JSON.stringify(trazos)); } catch (e) { aviso("No se pudo guardar en el navegador"); } };
const aviso = (t) => { const a = $("#aviso-clase"); a.textContent = t; a.classList.add("ver"); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("ver"), 1800); };

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-abrir]");
  if (!b) return;
  clase = CLASES[Number(b.dataset.abrir)];
  b.textContent = "Cargando…";
  bytes = await (await fetch(clase.pdf)).arrayBuffer();
  pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
  total = pdf.numPages; pag = 1;
  trazos = JSON.parse(localStorage.getItem(clave()) || "{}");
  $("#portada-clase").hidden = true; $("#escenario").hidden = false; document.body.classList.add("en-clase");
  b.textContent = "▶ Empezar";
  pantallaCompleta(true);
  setTool("lapiz"); render();
});

// Dibujo de la lámina
let tamano = { w: 1, h: 1 }, renderTask;
async function render() {
  const page = await pdf.getPage(pag);
  const v0 = page.getViewport({ scale: 1 });
  const W = window.innerWidth, H = window.innerHeight;
  const esc1 = Math.min(W / v0.width, H / v0.height);
  const dpr = window.devicePixelRatio || 1;
  const v = page.getViewport({ scale: esc1 * dpr });
  tamano = { w: Math.floor(v0.width * esc1), h: Math.floor(v0.height * esc1) };
  for (const c of [cPdf, cTinta, cLaser]) { c.width = v.width; c.height = v.height; c.style.width = tamano.w + "px"; c.style.height = tamano.h + "px"; }
  $("#lienzo-caja").style.width = tamano.w + "px"; $("#lienzo-caja").style.height = tamano.h + "px";
  if (renderTask) renderTask.cancel();
  renderTask = page.render({ canvasContext: cPdf.getContext("2d"), viewport: v });
  try { await renderTask.promise; } catch (e) { return; }
  $("#pagina").textContent = pag + " / " + total;
  pintarTinta();
}
function pintarTrazo(ctx, s, W, H) {
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = s.c; ctx.lineWidth = s.w * W;
  if (s.t === "resaltador") { ctx.globalAlpha = 0.35; ctx.lineCap = "butt"; }
  ctx.beginPath();
  s.p.forEach(([x, y], i) => (i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)));
  if (s.p.length === 1) ctx.lineTo(s.p[0][0] * W + 0.1, s.p[0][1] * H);
  ctx.stroke(); ctx.restore();
}
function pintarTinta() {
  xT.clearRect(0, 0, cTinta.width, cTinta.height);
  (trazos[pag] || []).forEach((s) => pintarTrazo(xT, s, cTinta.width, cTinta.height));
}
const ir = (n) => { n = Math.max(1, Math.min(total, n)); if (n !== pag) { pag = n; render(); } };

// Herramientas
function setTool(t) {
  tool = t;
  document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("activo", b.dataset.tool === t));
  cLaser.style.cursor = t === "laser" ? "none" : t === "mouse" ? "default" : "crosshair";
}
function setColor(c) { color = c; document.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("activo", b.dataset.color === c)); }
setColor(color);
const pos = (e) => { const r = cLaser.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };

let actual = null;
cLaser.addEventListener("pointerdown", (e) => {
  if (tool === "mouse" || tool === "laser") return;
  cLaser.setPointerCapture(e.pointerId);
  if (tool === "goma") { borrarEn(pos(e)); actual = { goma: true }; return; }
  actual = { t: tool, c: tool === "resaltador" ? (color === "#d00000" ? "#ffd400" : color) : color, w: tool === "resaltador" ? 0.018 : 0.0028, p: [pos(e)] };
  (trazos[pag] = trazos[pag] || []).push(actual);
  pintarTinta();
});
cLaser.addEventListener("pointermove", (e) => {
  const p = pos(e);
  if (tool === "laser") return laser(p);
  if (!actual) return;
  if (actual.goma) return borrarEn(p);
  actual.p.push(p); pintarTinta();
});
const fin = () => { if (actual) { actual = null; guardarLocal(); } };
cLaser.addEventListener("pointerup", fin); cLaser.addEventListener("pointercancel", fin);
cLaser.addEventListener("pointerleave", () => { estela = []; });

function borrarEn([x, y]) {
  const lista = trazos[pag] || [], r = 0.015, antes = lista.length;
  trazos[pag] = lista.filter((s) => !s.p.some(([a, b]) => Math.hypot((a - x) * 1.78, b - y) < r));
  if (trazos[pag].length !== antes) pintarTinta();
}

// Puntero láser con estela
let estela = [];
function laser(p) { estela.push({ p, t: performance.now() }); }
(function anim() {
  const ahora = performance.now();
  estela = estela.filter((e) => ahora - e.t < 350);
  xL.clearRect(0, 0, cLaser.width, cLaser.height);
  if (tool === "laser" && estela.length) {
    const W = cLaser.width, H = cLaser.height;
    xL.lineCap = "round"; xL.lineJoin = "round";
    for (let i = 1; i < estela.length; i++) {
      const a = estela[i - 1], b = estela[i], k = 1 - (ahora - b.t) / 350;
      xL.strokeStyle = `rgba(255,30,30,${0.5 * k})`; xL.lineWidth = W * 0.008 * k;
      xL.beginPath(); xL.moveTo(a.p[0] * W, a.p[1] * H); xL.lineTo(b.p[0] * W, b.p[1] * H); xL.stroke();
    }
    const u = estela[estela.length - 1].p;
    xL.fillStyle = "rgba(255,0,0,.9)"; xL.shadowColor = "#ff0000"; xL.shadowBlur = 18;
    xL.beginPath(); xL.arc(u[0] * W, u[1] * H, W * 0.006, 0, 7); xL.fill(); xL.shadowBlur = 0;
  }
  requestAnimationFrame(anim);
})();

// Navegación
let ultimaRueda = 0;
$("#escenario").addEventListener("wheel", (e) => {
  e.preventDefault();
  const ahora = Date.now();
  if (ahora - ultimaRueda < 350 || Math.abs(e.deltaY) < 4) return;
  ultimaRueda = ahora; ir(pag + (e.deltaY > 0 ? 1 : -1));
}, { passive: false });
document.addEventListener("keydown", (e) => {
  if ($("#escenario").hidden) return;
  const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && k === "z") { e.preventDefault(); return deshacer(); }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (["arrowright", "arrowdown", "pagedown", " ", "enter"].includes(k)) { e.preventDefault(); ir(pag + 1); }
  else if (["arrowleft", "arrowup", "pageup", "backspace"].includes(k)) { e.preventDefault(); ir(pag - 1); }
  else if (k === "home") ir(1); else if (k === "end") ir(total);
  else if (k === "l") setTool("laser"); else if (k === "p") setTool("lapiz"); else if (k === "h") setTool("resaltador");
  else if (k === "e") setTool("goma"); else if (k === "m") setTool("mouse"); else if (k === "f") pantallaCompleta();
  else if (k === "1" || k === "2" || k === "3") setColor(document.querySelectorAll("[data-color]")[Number(k) - 1].dataset.color);
  else if (k === "escape" && !document.fullscreenElement) salir();
});
function deshacer() { (trazos[pag] || []).pop(); pintarTinta(); guardarLocal(); }
function salir() { if (document.fullscreenElement) document.exitFullscreen(); $("#escenario").hidden = true; $("#portada-clase").hidden = false; document.body.classList.remove("en-clase"); }
function pantallaCompleta(forzar) {
  if (document.fullscreenElement && !forzar) document.exitFullscreen();
  else if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
}
window.addEventListener("resize", () => { if (pdf && !$("#escenario").hidden) render(); });

$("#barra-clase").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.tool) return setTool(b.dataset.tool);
  if (b.dataset.color) return setColor(b.dataset.color);
  const a = b.dataset.acc;
  if (a === "prev") ir(pag - 1); else if (a === "next") ir(pag + 1);
  else if (a === "deshacer") deshacer();
  else if (a === "limpiar") { if ((trazos[pag] || []).length) { trazos[pag] = []; pintarTinta(); guardarLocal(); aviso("Lámina limpia"); } }
  else if (a === "full") pantallaCompleta();
  else if (a === "salir") salir();
  else if (a === "guardar") descargar();
  else if (a === "subir") subir();
});

// PDF anotado: cada lámina con trazos recibe una capa PNG transparente encima
async function pdfAnotado() {
  const doc = await PDFLib.PDFDocument.load(bytes.slice(0));
  const paginas = doc.getPages();
  for (const [n, lista] of Object.entries(trazos)) {
    if (!lista.length || !paginas[n - 1]) continue;
    const pg = paginas[n - 1], { width, height } = pg.getSize();
    const c = document.createElement("canvas"); c.width = Math.round(width * 2); c.height = Math.round(height * 2);
    const x = c.getContext("2d"); lista.forEach((s) => pintarTrazo(x, s, c.width, c.height));
    const png = await doc.embedPng(c.toDataURL("image/png"));
    pg.drawImage(png, { x: 0, y: 0, width, height });
  }
  return await doc.save();
}
const nombrePdf = () => clase.pdf.split("/").pop().replace(/\.pdf$/i, "") + "_anotado.pdf";
async function descargar() {
  aviso("Preparando el PDF…");
  const blob = new Blob([await pdfAnotado()], { type: "application/pdf" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nombrePdf();
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  aviso("✔ PDF anotado descargado");
}

// Subida al material del módulo (Apps Script en el Drive de la docente)
async function subir() {
  const url = SITIO.subida && SITIO.subida.url;
  if (!url) return aviso("La subida aún no está conectada");
  if (document.fullscreenElement) await document.exitFullscreen();
  let clave = localStorage.getItem("mathconomia-clave");
  if (!clave) { clave = (window.prompt("Clave de subida (te la dio el script de Google):") || "").trim(); if (!clave) return; }
  aviso("Subiendo al material…");
  const datos = await pdfAnotado();
  let bin = ""; for (let i = 0; i < datos.length; i += 0x8000) bin += String.fromCharCode.apply(null, datos.subarray(i, i + 0x8000));
  try {
    const r = await (await fetch(url, { method: "POST", body: JSON.stringify({ clave, id: clase.id, modulo: clase.modulo, titulo: clase.titulo, nombre: nombrePdf(), pdf: btoa(bin) }) })).json();
    if (r.ok) { localStorage.setItem("mathconomia-clave", clave); aviso("✔ Subido al material de " + clase.modulo.toUpperCase()); }
    else if (r.error === "clave") { localStorage.removeItem("mathconomia-clave"); aviso("Clave incorrecta"); }
    else aviso("No se pudo subir");
  } catch (e) { aviso("No se pudo subir (revisa tu conexión)"); }
}
