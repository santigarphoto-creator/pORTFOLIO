/* =========================================================
   Lógica de la web. Para cambiar textos o proyectos,
   edita contenido.js (no hace falta tocar este archivo).
   ========================================================= */
/* Valores por defecto: si falta algún campo en contenido.js, la web sigue funcionando */
const C = Object.assign({
  logo: "", frase: "", presentacion: "", email: "", instagram: "#", linkedin: "#",
  servicios: [], clientes: [], proyectos: [],
  contactoTitulo: "Cuéntame tu proyecto",
  contactoIntro: "Te respondo en menos de 48 horas.",
  tiposProyecto: ["Identidad", "Web / digital", "Motion", "Dirección de arte", "Otro"],
  presupuestos: [],   // si no hay presupuestos, esa pregunta no se muestra
  mensajeEnviado: "¡Gracias! Lo he recibido y te escribo muy pronto.",
}, window.CONTENIDO || {});
const PROJECTS = C.proyectos;
const $ = (id) => document.getElementById(id);
const body = document.body;
const pad = (n) => String(n).padStart(2, "0");

/* ---------- Textos generales ---------- */
document.title = C.tituloPestana;
document.querySelector('meta[name="description"]').content = C.descripcionGoogle;
$("logo").textContent = C.logo;
$("hTotal").textContent = pad(PROJECTS.length);
$("frase").textContent = C.frase;
$("presentacion").textContent = C.presentacion;
$("emailTxt").textContent = C.email;
$("emailTxt2").textContent = C.email;
document.querySelectorAll(".js-mail").forEach((a) => (a.href = "mailto:" + C.email));
$("ig").href = C.instagram;
$("li").href = C.linkedin;
const fillList = (id, items) => (items || []).filter(Boolean).forEach((t) => {
  const li = document.createElement("li"); li.textContent = t; $(id).appendChild(li);
});
fillList("servicios", C.servicios);
fillList("clientes", C.clientes);

/* ---------- Capas de media ---------- */
const placeholder = (c) => `radial-gradient(40% 54% at 50% 50%, color-mix(in srgb, ${c} 45%, white), ${c} 55%, #020306)`;

const layers = PROJECTS.map((p) => {
  const el = document.createElement("div");
  el.className = "layer";
  if (p.video) {
    const v = Object.assign(document.createElement("video"), { src: p.video, muted: true, loop: true, playsInline: true, preload: "metadata" });
    el.appendChild(v);
  } else {
    el.style.background = placeholder(p.color || "#3F6FD8");
  }
  $("media").appendChild(el);
  return el;
});

let current = -1;
function showMedia(i) {
  if (i === current) return;
  layers.forEach((l, k) => {
    l.classList.remove("is-leaving");
    if (k === current) l.classList.add("is-leaving");
    l.classList.toggle("is-active", k === i);
    const v = l.querySelector("video");
    if (v) k === i ? v.play().catch(() => {}) : v.pause();
  });
  current = i;
}

/* ---------- HOME ---------- */
const bars = PROJECTS.map(() => $("progress").appendChild(document.createElement("i")));
const swap = (el, text) => {
  const s = document.createElement("span"); s.className = "swap"; s.textContent = text;
  el.replaceChildren(s);
};
function setHome(i) {
  const p = PROJECTS[i];
  showMedia(i);
  swap($("hNum"), pad(i + 1));
  swap($("hClient"), p.cliente);
  swap($("hTitle"), p.titulo);
  fitTitle();
  swap($("hYear"), p.año);
  bars.forEach((b, k) => b.classList.toggle("is-on", k === i));
  if (typeof updateCursorText === "function" && body.classList.contains("cursor-on")) updateCursorText();
}

/* Ajusta el tamaño del título para que ocupe ~92% del ancho */
function fitTitle() {
  const t = $("hTitle"), frame = document.querySelector(".frame");
  t.style.fontSize = "100px";
  const w = (t.firstElementChild || t).getBoundingClientRect().width || 1;
  const size = Math.min((frame.clientWidth * 0.92 / w) * 100, frame.clientHeight * 0.42);
  t.style.fontSize = size + "px";
  document.querySelector(".home-meta").style.top = `calc(50% + ${size * 0.42 + 18}px)`;
}
window.addEventListener("resize", fitTitle);
document.fonts && document.fonts.ready.then(fitTitle);

let locked = false;
function step(dir) {
  if (locked || body.dataset.view !== "home" || !$("player").hidden) return;
  locked = true;
  setHome((current + dir + PROJECTS.length) % PROJECTS.length);
  setTimeout(() => (locked = false), 1100);
}
window.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > 8) step(e.deltaY > 0 ? 1 : -1); }, { passive: true });
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePlayer();
  if (["ArrowRight", "ArrowDown"].includes(e.key)) step(1);
  if (["ArrowLeft", "ArrowUp"].includes(e.key)) step(-1);
});
let touchY = null;
window.addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), { passive: true });
window.addEventListener("touchend", (e) => {
  if (touchY === null) return;
  const d = touchY - e.changedTouches[0].clientY;
  if (Math.abs(d) > 40) step(d > 0 ? 1 : -1);
  touchY = null;
});

/* ---------- WORKS ---------- */
PROJECTS.forEach((p, i) => {
  const li = document.createElement("li");
  li.className = "cell";
  li.dataset.index = i;
  li.innerHTML = `<div class="cell__rule"></div><p class="cell__year"></p><p class="cell__title"></p><p class="cell__client"></p>`;
  li.querySelector(".cell__year").textContent = p.año;
  li.querySelector(".cell__title").textContent = p.titulo;
  li.querySelector(".cell__client").textContent = p.cliente;
  $("grid").appendChild(li);
});
const cells = [...document.querySelectorAll(".cell")];

$("grid").addEventListener("pointerover", (e) => {
  const c = e.target.closest(".cell");
  if (!c) return;
  body.classList.add("is-hovering");
  hoverIdx = +c.dataset.index;
  cells.forEach((x) => x.classList.toggle("is-active", x === c));
  showMedia(+c.dataset.index);
});
$("grid").addEventListener("pointerleave", () => {
  body.classList.remove("is-hovering");
  hoverIdx = null; body.classList.remove("cursor-on");
  cells.forEach((x) => x.classList.remove("is-active"));
});
$("grid").addEventListener("click", (e) => {
  const c = e.target.closest(".cell");
  if (c) openProject(+c.dataset.index);
});
document.querySelector(".view--home").addEventListener("click", () => openProject(current));

/* ---------- Vídeo completo (YouTube) ---------- */
function youtubeId(url) {
  const m = (url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
function openProject(i) {
  const id = youtubeId(PROJECTS[i].youtube);
  if (!id) return;
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.allow = "autoplay; fullscreen; picture-in-picture";
  f.allowFullscreen = true;
  $("playerBox").replaceChildren(f);
  $("player").hidden = false;
}
function closePlayer() {
  $("player").hidden = true;
  $("playerBox").replaceChildren();
}
$("playerClose").addEventListener("click", closePlayer);
$("player").addEventListener("click", (e) => { if (e.target === $("player")) closePlayer(); });

/* ---------- Formulario de contacto (Netlify Forms) ---------- */
$("contactoTitulo").textContent = C.contactoTitulo;
$("contactoIntro").textContent = C.contactoIntro;
const chips = (id, name, items) => {
  items = (items || []).filter(Boolean);
  if (!items.length) { $(id).closest("fieldset").hidden = true; return; }   // sin opciones → se oculta la pregunta
  items.forEach((t, k) => {
  const l = document.createElement("label"); l.className = "chip";
  const i = Object.assign(document.createElement("input"), { type: "radio", name, value: t });
  if (k === 0 && name === "tipo") i.required = true;
  const sp = document.createElement("span"); sp.textContent = t;
  l.append(i, sp); $(id).appendChild(l);
  });
};
chips("chipsTipo", "tipo", C.tiposProyecto);
chips("chipsPresupuesto", "presupuesto", C.presupuestos);

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target, status = $("formStatus"), btn = form.querySelector("button");
  btn.disabled = true; status.textContent = "Enviando…";
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset(); form.classList.add("is-sent");
    status.textContent = C.mensajeEnviado;
  } catch {
    status.textContent = "No se ha podido enviar. Escríbeme a " + C.email;
  } finally { btn.disabled = false; }
});

/* ---------- Router (#home, #works, #info, #contacto) ---------- */
function route() {
  const view = location.hash.replace("#", "") || "home";
  body.dataset.view = ["home", "works", "info", "contacto"].includes(view) ? view : "home";
  body.classList.remove("is-hovering");
  document.querySelectorAll(".nav a[data-view]").forEach((a) => a.classList.toggle("is-on", a.dataset.view === body.dataset.view));
  if (body.dataset.view === "home") setHome(Math.max(current, 0));
}
window.addEventListener("hashchange", route);

/* ---------- Cursor: el nombre del proyecto aparece al mover el ratón ---------- */
const cursor = $("cursor");
let mx = 0, my = 0, cx = 0, cy = 0, idle = null, hoverIdx = null;

function cursorProject() {
  if (body.dataset.view === "home") return current;
  if (body.dataset.view === "works" && hoverIdx !== null) return hoverIdx;
  return null;
}
function updateCursorText() {
  const i = cursorProject();
  if (i === null || i < 0) { body.classList.remove("cursor-on"); return false; }
  const p = PROJECTS[i];
  if ($("cursorName").textContent !== p.titulo) {
    $("cursorName").textContent = p.titulo;
    cursor.classList.remove("pop"); void cursor.offsetWidth; cursor.classList.add("pop");
  }
  $("cursorSub").hidden = !youtubeId(p.youtube);
  return true;
}
window.addEventListener("pointermove", (e) => {
  mx = e.clientX; my = e.clientY;
  if (!updateCursorText()) return;
  body.classList.add("cursor-on");
  clearTimeout(idle);
  idle = setTimeout(() => body.classList.remove("cursor-on"), 1400);   // se esconde al parar
});
document.documentElement.addEventListener("pointerleave", () => body.classList.remove("cursor-on"));
(function loop() {   // sigue al ratón con un poco de retraso
  cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
  cursor.style.transform = `translate(${cx + 18}px, ${cy + 14}px)`;
  requestAnimationFrame(loop);
})();

route();
