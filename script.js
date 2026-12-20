/* Si una imagen no está en su carpeta, la busca suelta en la raíz (por si se subió fuera);
   si tampoco está, quita la foto de la mesa del Lab para que no se vea rota */
document.addEventListener("error", (e) => {
  const i = e.target;
  if (!i || i.tagName !== "IMG") return;
  const src = i.getAttribute("src") || "";
  if (!i.dataset.fb && src.includes("/") && !/^https?:/.test(src)) { i.dataset.fb = "1"; i.src = src.split("?")[0].split("/").pop(); return; }
  const pr = i.closest(".lab-print"); if (pr) pr.remove();
}, true);
/* =========================================================
   Lógica de la web. Para cambiar textos, proyectos o el Lab,
   edita contenido.js (no hace falta tocar este archivo).
   ========================================================= */

/* Valores por defecto: si falta algún campo en contenido.js, la web sigue funcionando */
const C = Object.assign({
  tituloPestana: "", descripcionGoogle: "",
  logo: "", frase: "", presentacion: "", email: "", instagram: "#", linkedin: "#",
  servicios: [], clientes: [], proyectos: [],
  contactoTitulo: "Cuéntame tu proyecto",
  contactoIntro: "Te respondo en menos de 48 horas.",
  tiposProyecto: ["Dirección creativa", "Vídeo", "Foto", "Fanzine", "Otro"],
  presupuestos: [],
  mensajeEnviado: "¡Gracias! Lo he recibido y te escribo muy pronto.",
  formspree: "",
  worksIntro: "Proyectos seleccionados",
  labIntro: "Pruebas, proyectos personales y cosas que hago por el gusto de hacerlas.",
  lab: [],
}, window.CONTENIDO || {});

const PROJECTS = (C.proyectos || []).filter((p) => p && p.titulo);
/* Portada: los proyectos marcados con destacado: true (máx. 5). Si no hay ninguno marcado, los 5 primeros. */
const FEATURED = (() => { const f = PROJECTS.filter((p) => p.destacado); return (f.length ? f : PROJECTS).slice(0, C.maxDestacados || 5); })();
/* Imagen o vídeo principal de un proyecto: el clip, la portada o la primera foto */
const cover = (p) => p.video || p.portada || (Array.isArray(p.fotos) ? p.fotos.find((f) => f && !/^#|^rgb|^hsl/.test(f)) : "") || "";
const CATS = { video: "Vídeo", foto: "Foto", diseño: "Diseño", diseno: "Diseño" };
const catOf = (p) => (p.categoria || "video").toLowerCase();
const LAB = (C.lab || []).filter((x) => x && x.titulo);
const $ = (id) => document.getElementById(id);
const body = document.body;
const pad = (n) => String(n).padStart(2, "0");
const slug = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);

/* Fondo provisional (gradiente) a partir de un color */
const placeholder = (c) => `radial-gradient(40% 54% at 50% 50%, color-mix(in srgb, ${c} 45%, white), ${c} 55%, #020306)`;
const isColor = (s) => /^#|^rgb|^hsl/.test(s || "");
const isVideo = (s) => /\.(mp4|webm|mov)$/i.test(s || "");

/* Crea un vídeo, imagen o color según lo que haya */
function mediaNode(src, color, { autoplay = false } = {}) {
  if (src && isVideo(src)) {
    // la imagen fija (mismo nombre .jpg) se ve al instante mientras carga el vídeo
    const poster = src.replace(/\.(mp4|webm|mov)$/i, ".jpg");
    // En iPhone/Android, "muted" y "playsinline" tienen que estar ANTES de poner el vídeo para que se reproduzca solo
    const v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = autoplay;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
    v.preload = "metadata"; v.poster = poster; v.src = src;
    return v;
  }
  if (src && !isColor(src)) return Object.assign(document.createElement("img"), { src, alt: "", loading: "lazy", decoding: "async" });
  const d = el("div", "ph");
  d.style.background = placeholder(isColor(src) ? src : color || "#3F6FD8");
  return d;
}

/* ---------- Textos generales ---------- */
// El título y la descripción para Google están fijos en index.html (<head>), para que
// también los lean WhatsApp, Instagram, etc., que no ejecutan este archivo.
$("logo").textContent = C.logo;
$("hTotal").textContent = pad(FEATURED.length);
$("scrollHint").textContent = window.matchMedia("(hover: none)").matches ? (C.textoScrollMovil || "Desliza entre mis proyectos destacados") : (C.textoScroll || "Scrollea entre mis proyectos destacados");
$("frase").textContent = C.frase;
$("presentacion").textContent = C.presentacion;
if (C.fotoAbout) $("aboutFoto").src = C.fotoAbout; else $("aboutFoto").closest("figure").remove();
/* La foto de About mide de alto lo mismo que el texto (cuadrada) */
function sizeAbout() {
  const fig = document.querySelector(".about__photo"); if (!fig) return;
  const h = $("presentacion").offsetHeight;
  if (h) { fig.style.width = h + "px"; fig.style.height = h + "px"; }
}
window.addEventListener("resize", sizeAbout);
document.fonts && document.fonts.ready.then(sizeAbout);
$("emailTxt").textContent = C.email;
$("emailTxt2").textContent = C.email;
document.querySelectorAll(".js-mail").forEach((a) => (a.href = "mailto:" + C.email));
$("ig").href = C.instagram;
$("li").href = C.linkedin;
/* CV: un botón que, al pulsarlo, deja elegir idioma (cv: { es: "…pdf", en: "…pdf" } o un solo "…pdf") */
(function cv() {
  const files = typeof C.cv === "string" ? (C.cv ? { es: C.cv } : {}) : (C.cv || {});
  const names = { es: "Español", en: "English" };
  const langs = Object.keys(files).filter((k) => files[k]);
  if (!langs.length) return;
  $("cvItem").hidden = false;
  langs.forEach((k) => {
    const a = el("a", "cv-opt", names[k] || k.toUpperCase());
    a.href = files[k]; a.setAttribute("download", ""); a.target = "_blank"; a.rel = "noopener";
    $("cvOpts").appendChild(a);
  });
  $("cvBtn").addEventListener("click", () => {
    if (langs.length === 1) { $("cvOpts").firstChild.click(); return; }
    const open = $("cvItem").classList.toggle("is-open");
    $("cvBtn").setAttribute("aria-expanded", open);
  });
})();
const fillList = (id, items) => list(items).forEach((t) => $(id).appendChild(el("li", null, t)));
fillList("servicios", C.servicios);
fillList("clientes", C.clientes);

/* =========================================================
   HOME — título gigante con el vídeo dentro
   ========================================================= */
const layers = FEATURED.map((p) => {
  const l = el("div", "layer");
  if (cover(p)) l.appendChild(mediaNode(cover(p)));
  else l.style.background = placeholder(p.color || "#3F6FD8");
  $("media").appendChild(l);
  return l;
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
  preloadNeighbours(i);
}

/* Precarga el vídeo anterior y el siguiente para que al hacer scroll ya estén listos
   (en móvil solo el siguiente, para no gastar datos) */
function preloadNeighbours(i) {
  const n = layers.length; if (!n) return;
  const wanted = window.matchMedia("(hover: none)").matches ? [i + 1] : [i + 1, i - 1];
  wanted.forEach((k) => {
    const v = layers[(k + n) % n]?.querySelector("video");
    if (v && v.preload !== "auto") { v.preload = "auto"; v.load(); }
  });
}

const bars = FEATURED.map(() => $("progress").appendChild(document.createElement("i")));
const swap = (node, text) => { const s = el("span", "swap", text); node.replaceChildren(s); };

function setHome(i) {
  const p = FEATURED[i];
  if (!p) return;
  showMedia(i);
  swap($("hNum"), pad(i + 1));
  swap($("hTitle"), p.cliente || p.titulo);        // en grande: el cliente
  swap($("hClient"), p.rol || (p.cliente ? p.titulo : ""));   // debajo, en pequeño: tu rol (o el proyecto si no hay rol) y el año
  fitTitle();
  swap($("hYear"), p.año || "");
  bars.forEach((b, k) => b.classList.toggle("is-on", k === i));
  if (body.classList.contains("cursor-on")) updateCursorText();
}

function fitTitle() {
  const t = $("hTitle"), frame = document.querySelector(".frame");
  t.style.fontSize = "100px";
  const w = (t.firstElementChild || t).getBoundingClientRect().width || 1;
  const size = Math.min((frame.clientWidth * 0.92 / w) * 100, frame.clientHeight * 0.32);
  t.style.fontSize = size + "px";
  document.querySelector(".home-meta").style.top = `calc(50% + ${size * 0.5 + 12}px)`;
}
window.addEventListener("resize", fitTitle);
document.fonts && document.fonts.ready.then(fitTitle);

let locked = false;
const STEP_MS = 900;                               // duración de la transición (igual que en styles.css)
function step(dir) {
  if (locked || body.dataset.view !== "home" || !$("player").hidden || !$("fz").hidden || !FEATURED.length) return;
  locked = true;
  const d = dir > 0 ? "next" : "prev";            // dirección del scroll: abajo → el siguiente sube
  $("media").dataset.dir = d;
  document.querySelector(".view--home").dataset.dir = d;
  setHome((current + dir + FEATURED.length) % FEATURED.length);
  setTimeout(() => (locked = false), STEP_MS);
}

/* Rueda / trackpad: un gesto = un proyecto.
   El trackpad sigue enviando "inercia" durante ~1 s; se ignora hasta que el gesto termina,
   así no salta dos proyectos ni se queda "pegado". */
let wheelAcc = 0, wheelIdle = null, gestureUsed = false;
window.addEventListener("wheel", (e) => {
  if (body.dataset.view !== "home") return;
  clearTimeout(wheelIdle);
  wheelIdle = setTimeout(() => { gestureUsed = false; wheelAcc = 0; }, 160);   // fin del gesto
  if (gestureUsed) return;
  wheelAcc += e.deltaY;
  if (Math.abs(wheelAcc) > 30 && !locked) {
    step(wheelAcc > 0 ? 1 : -1);
    gestureUsed = true; wheelAcc = 0;
  }
}, { passive: true });

/* Si el móvil bloqueó la reproducción automática (p. ej. en modo ahorro de batería),
   el vídeo arranca en cuanto la persona toca la pantalla */
function playActive() {
  const v = layers[current]?.querySelector("video");
  if (v && v.paused) v.play().catch(() => {});
}
["touchstart", "pointerdown", "keydown"].forEach((ev) => window.addEventListener(ev, playActive, { passive: true }));
document.addEventListener("visibilitychange", () => { if (!document.hidden) playActive(); });
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closePlayer(); closeLab(); }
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
document.querySelector(".view--home").addEventListener("click", () => {
  if (FEATURED[current]) location.hash = "works/" + slug(FEATURED[current].titulo);
});

/* =========================================================
   WORKS — índice con más información + vista previa
   ========================================================= */
$("worksIntro").textContent = C.worksIntro;
$("worksCount").textContent = `(${pad(PROJECTS.length)})`;

PROJECTS.forEach((p, i) => {
  const a = el("a", "row");
  a.href = "#works/" + slug(p.titulo);
  a.dataset.index = i;
  a.dataset.cat = catOf(p);
  const big = el("span", "row__title", p.cliente || p.titulo);   // en grande: el cliente
  const nPiezas = list(p.piezas).length;
  if (nPiezas) big.appendChild(el("sup", null, `(${pad(nPiezas + 1)})`));   // nº de piezas con ese cliente
  a.append(
    el("span", "row__num", pad(i + 1)),
    big,
    el("span", "row__role", p.rol || ""),                // en pequeño: tu rol…
    el("span", "row__type", p.formato || ""),            // …y el tipo de proyecto
    el("span", "row__year", p.año || ""),
  );
  $("rows").appendChild(a);
});

/* Filtros por tipo (Todo / Vídeo / Foto / Diseño): solo si hay más de un tipo */
const usedCats = [...new Set(PROJECTS.map(catOf))];
if (usedCats.length > 1) {
  const bar = $("filters");
  const mk = (key, label, n) => {
    const b = el("button", "filter", null);
    b.append(label, el("sup", null, `(${pad(n)})`));
    b.dataset.cat = key;
    b.addEventListener("click", () => {
      bar.querySelectorAll(".filter").forEach((x) => x.classList.toggle("is-on", x === b));
      document.querySelectorAll("#rows .row").forEach((r) => (r.hidden = key !== "all" && r.dataset.cat !== key));
    });
    bar.appendChild(b);
    return b;
  };
  mk("all", "Todo", PROJECTS.length).classList.add("is-on");
  usedCats.forEach((c) => mk(c, CATS[c] || c, PROJECTS.filter((p) => catOf(p) === c).length));
}

/* Miniatura que sigue al ratón por la lista */
const preview = $("preview");
let previewIdx = null;
$("rows").addEventListener("pointerover", (e) => {
  const r = e.target.closest(".row");
  if (!r) return;
  const i = +r.dataset.index;
  if (i !== previewIdx) {
    previewIdx = i;
    const p = PROJECTS[i];
    preview.replaceChildren(mediaNode(cover(p), p.color, { autoplay: true }));
    const v = preview.querySelector("video"); if (v) v.play().catch(() => {});
  }
  body.classList.add("preview-on");
});
$("rows").addEventListener("pointerleave", () => { body.classList.remove("preview-on"); previewIdx = null; });

/* =========================================================
   FICHA DE PROYECTO (#works/nombre)
   ========================================================= */
function renderCase(i) {
  const p = PROJECTS[i];
  const box = $("caseBody");
  box.replaceChildren();
  $("caseCount").textContent = `${pad(i + 1)} / ${pad(PROJECTS.length)}`;

  // Cabecera
  const head = el("header", "case__head");
  head.append(el("p", "case__eyebrow", [p.cliente, p.año].filter(Boolean).join(" — ")), el("h2", "case__title", p.titulo));
  box.appendChild(head);

  // Media principal
  const hero = el("div", "case__hero");
  hero.appendChild(mediaNode(cover(p), p.color, { autoplay: true }));
  if (youtubeId(p.youtube)) {
    const b = el("button", "case__play");
    b.innerHTML = '<i class="dot"></i>Ver vídeo completo';
    b.addEventListener("click", () => openPlayer(p.youtube));
    hero.appendChild(b);
  }
  box.appendChild(hero);
  const hv = hero.querySelector("video"); if (hv) hv.play().catch(() => {});

  // Datos
  const meta = el("dl", "case__meta");
  [["Cliente", p.cliente], ["Año", p.año], ["Rol", p.rol], ["Formato", p.formato]].forEach(([k, v]) => {
    if (!v) return;
    const d = el("div"); d.append(el("dt", null, k), el("dd", null, v)); meta.appendChild(d);
  });
  box.appendChild(meta);

  // Texto + créditos
  if (p.descripcion || list(p.creditos).length) {
    const txt = el("section", "case__text");
    txt.appendChild(el("h3", null, "Sobre el proyecto"));
    const col = el("div");
    const desc = el("div", "case__descs");
    list(p.descripcion).forEach((par) => desc.appendChild(el("p", "case__desc", par)));
    col.appendChild(desc);
    // Checklist opcional al lado de la descripción ("Qué hicimos")
    const check = list(p.checklist);
    if (check.length) {
      col.classList.add("has-check");
      const aside = el("aside", "case__check");
      aside.appendChild(el("h4", null, p.checklistTitulo || "Qué hicimos"));
      const ul = el("ul");
      check.forEach((t, k) => {
        const li = el("li"); li.style.setProperty("--i", k);
        li.textContent = t;
        ul.appendChild(li);
      });
      aside.appendChild(ul);
      col.appendChild(aside);
      // las etiquetas aparecen una a una cuando la lista entra en pantalla
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { aside.classList.add("is-done"); io.disconnect(); } }), { threshold: 0.4 });
      io.observe(aside);
    }
    if (list(p.creditos).length) {
      const ul = el("ul", "case__credits");
      list(p.creditos).forEach((c) => {
        const [rol, ...nombre] = String(c).split(":");
        const li = el("li"); li.append(el("span", null, nombre.length ? rol.trim() : ""), el("span", null, (nombre.join(":") || rol).trim()));
        ul.appendChild(li);
      });
      col.appendChild(ul);
    }
    txt.appendChild(col);
    box.appendChild(txt);
  }

  // Más piezas para el mismo cliente
  const piezas = list(p.piezas).filter((x) => x && (x.titulo || x.video || x.youtube));
  if (piezas.length) {
    const sec = el("section", "case__piezas");
    const hd = el("h3"); hd.append(`Más con ${p.cliente || p.titulo} `, el("sup", null, `(${pad(piezas.length)})`));
    const grid = el("div", "piezas-grid");
    piezas.forEach((x, k) => {
      const card = el("figure", "pieza");
      const m = el("div", "pieza__media");
      m.appendChild(mediaNode(x.video || x.portada || "", x.color || p.color));
      const v = m.querySelector("video");
      card.addEventListener("pointerenter", () => v && v.play().catch(() => {}));
      card.addEventListener("pointerleave", () => v && v.pause());
      const cap = el("figcaption");
      cap.append(el("span", null, pad(k + 1)), el("strong", null, x.titulo || ""), el("span", null, [x.formato, x.año].filter(Boolean).join(" · ")));
      if (youtubeId(x.youtube)) cap.appendChild(el("em", null, "Ver ↗"));
      card.append(m, cap);
      card.addEventListener("click", () => {
        if (youtubeId(x.youtube)) return openPlayer(x.youtube);
        if (x.video) {   // sin YouTube: se ve arriba, en grande
          hero.querySelector("video, img, .ph")?.replaceWith(mediaNode(x.video, p.color, { autoplay: true }));
          hero.querySelector("video")?.play().catch(() => {});
          $("caseScroll").scrollTo({ top: hero.offsetTop - 80, behavior: "smooth" });
        }
      });
      grid.appendChild(card);
    });
    sec.append(hd, grid);
    box.appendChild(sec);
  }

  // Behind the scenes: fotos del rodaje hechas con el móvil (debajo de la descripción)
  const bts = list(p.bts).map((b) => (typeof b === "string" ? { src: b } : b)).filter((b) => b.src);
  if (bts.length) {
    const sec = el("section", "case__bts");
    const hd = el("h3"); hd.append("Behind the scenes ", el("sup", null, `(${pad(bts.length)})`));
    const grid = el("div", "bts-grid");
    bts.forEach((b, k) => {
      const fig = el("figure", "bts");
      const img = el("div", "bts__img"); img.appendChild(mediaNode(b.src, p.color));
      const cap = el("figcaption"); cap.append(el("span", null, pad(k + 1)), el("span", null, b.texto || ""));
      fig.append(img, cap);
      fig.addEventListener("click", () => openBox({ media: b.src, color: p.color, titulo: p.titulo, meta: `Behind the scenes — ${pad(k + 1)}/${pad(bts.length)}`, texto: b.texto, bts: true }));
      grid.appendChild(fig);
    });
    sec.append(hd, grid);
    box.appendChild(sec);
    // en móvil (sin ratón) se enfoca la foto que está en el centro de la pantalla
    if (window.matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => en.target.classList.toggle("is-focus", en.isIntersecting)),
        { root: $("caseScroll"), rootMargin: "-40% 0px -40% 0px" });
      grid.querySelectorAll(".bts").forEach((f) => io.observe(f));
    }
  }

  // Galería
  if (list(p.fotos).length) {
    const g = el("div", "case__gallery");
    list(p.fotos).forEach((f) => { const fig = el("figure"); fig.appendChild(mediaNode(f, p.color)); g.appendChild(fig); });
    box.appendChild(g);
  }

  // Siguiente
  const n = PROJECTS[(i + 1) % PROJECTS.length];
  const next = el("a", "case__next");
  next.href = "#works/" + slug(n.titulo);
  next.append(el("span", null, "Siguiente proyecto"), el("strong", null, n.titulo + " →"));
  box.appendChild(next);

  $("caseScroll").scrollTop = 0;
}

/* =========================================================
   LAB
   ========================================================= */
$("labIntro").textContent = C.labIntro;
const sizes = { grande: "l", mediano: "m", pequeño: "s", pequeno: "s" };
LAB.forEach((x, i) => {
  const b = el("button", "lab-item lab-item--" + (sizes[(x.tamaño || x.tamano || "mediano").toLowerCase()] || "m"));
  b.dataset.index = i;
  const m = el("div", "lab-item__media"); m.appendChild(mediaNode(x.media, x.color));
  const cap = el("div", "lab-item__cap");
  cap.append(el("span", null, x.titulo), el("span", null, [x.tipo, x.año].filter(Boolean).join(" · ")));
  b.append(m, cap);
  if (x.texto) b.appendChild(el("p", "lab-item__text", x.texto));
  b.addEventListener("pointerenter", () => { const v = m.querySelector("video"); if (v) v.play().catch(() => {}); });
  b.addEventListener("pointerleave", () => { const v = m.querySelector("video"); if (v) v.pause(); });
  if (x.fanzine) {   // fanzine: formato vertical y aviso de páginas abiertas
    b.classList.add("lab-item--fz");
    m.appendChild(el("span", "lab-item__badge", `Hojea ${x.fanzine.libres} páginas →`));
  }
  b.addEventListener("click", () => (x.fanzine ? openFanzine(x) : openLab(i)));
  $("labGrid").appendChild(b);
});
if (!LAB.length) $("labGrid").appendChild(el("p", "lab-empty", "Próximamente."));
// Con una sola pieza: el título del Lab a la izquierda y la pieza en grande a la derecha
document.querySelector(".view--lab").classList.toggle("is-single", LAB.length === 1);

/* Con una sola pieza se cuenta más: historia, ficha técnica y botón de contacto */
if (LAB.length === 1) {
  const x = LAB[0];
  const more = el("div", "lab-more");
  // la pieza se queda solo con la portada; la información va en esta columna
  const item = $("labGrid").querySelector(".lab-item");
  if (item) item.querySelectorAll(".lab-item__cap, .lab-item__text").forEach((n) => n.remove());
  more.appendChild(el("p", "lab-more__kicker", [x.tipo, x.año].filter(Boolean).join(", ")));
  more.appendChild(el("h3", "lab-more__title", x.titulo));
  if (x.texto) more.appendChild(el("p", "lab-more__lead", x.texto));
  list(x.historia).forEach((par) => more.appendChild(el("p", "lab-more__p", par)));
  if (x.noticia && x.noticia.imagen) {
    const fig = el("figure", "lab-more__news");
    fig.appendChild(Object.assign(document.createElement("img"), { src: x.noticia.imagen, alt: x.noticia.pie || "Noticia", loading: "lazy" }));
    if (x.noticia.pie) fig.appendChild(el("figcaption", null, x.noticia.pie));
    more.appendChild(fig);
  }
  const colofon = x.colofon || list(x.ficha).join(". ");
  if (colofon) more.appendChild(el("p", "lab-more__colofon", colofon));
  if (x.contacto) {
    const a = el("a", "lab-more__cta"); a.href = "#contacto";
    a.textContent = x.contacto;
    a.addEventListener("click", () => setTimeout(() => {
      const t = document.querySelector('#form textarea[name="mensaje"]');
      if (t && !t.value) t.value = `Hola Santi, me interesa «${x.titulo}».`;
      pickTipo();
    }, 50));
    more.appendChild(a);
  }
  $("labGrid").appendChild(more);
}

/* LAB — cuarto oscuro: fotos sueltas que se arrastran y se revelan al tocarlas */
(function labDarkroom() {
  const view = document.querySelector(".view--lab");
  const fotos = LAB.flatMap((x) => list(x.fotos));
  // luz roja que sigue al ratón y grano de película
  view.appendChild(el("div", "lab-grain"));
  const glow = el("div", "lab-glow"); view.appendChild(glow);
  view.addEventListener("pointermove", (e) => {
    glow.style.setProperty("--x", e.clientX + "px");
    glow.style.setProperty("--y", e.clientY + "px");
  });
  // la portada del fanzine se inclina con el ratón
  const cover = view.querySelector(".lab-item--fz .lab-item__media");
  if (cover && matchMedia("(hover: hover)").matches) {
    cover.addEventListener("pointermove", (e) => {
      const r = cover.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cover.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      cover.style.setProperty("--gx", (x + 0.5) * 100 + "%"); cover.style.setProperty("--gy", (y + 0.5) * 100 + "%");
    });
    cover.addEventListener("pointerleave", () => (cover.style.transform = ""));
  }
  if (!fotos.length) return;
  const mesa = el("div", "lab-mesa");
  const tip = el("span", "lab-tip"); view.appendChild(tip);
  let z = 10;
  view.addEventListener("pointermove", (e) => {
    const f = e.target.closest && e.target.closest(".lab-print");
    tip.textContent = f ? (f.classList.contains("is-revealed") ? "mover" : "revelar") : "";
    tip.classList.toggle("is-on", !!f && !f.classList.contains("is-drag"));
    tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 14}px)`;
  });
  // posiciones de partida: un montón desordenado
  const mobile = matchMedia("(max-width: 800px)").matches;
  const spots = mobile
    ? [[4, 12, -4, 1], [46, 8, 3, .8], [12, 46, 2, .9], [52, 44, -3, 1.1], [30, 24, 5, .7], [6, 62, -2, .8], [44, 66, -5, 1]]
    : [[5, 42, -4, 1], [19, 47, 3, .78], [3, 60, 2, .9], [16, 63, -3, 1.12], [27, 52, 5, .7], [9, 70, -2, .8], [24, 40, -5, 1]];
  fotos.forEach((src, i) => {
    const f = el("div", "lab-print");
    const [x, y, r, k] = spots[i % spots.length];
    f.style.left = x + "%"; f.style.top = y + "%"; f.style.setProperty("--r", r + "deg"); f.style.setProperty("--k", k);
    f.style.zIndex = ++z;
    const img = Object.assign(document.createElement("img"), { src, alt: "", draggable: false, loading: "lazy" });
    f.appendChild(img);
    let sx, sy, ox, oy, moved;
    f.addEventListener("pointerdown", (e) => {
      e.preventDefault(); f.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; ox = f.offsetLeft; oy = f.offsetTop; moved = false;
      f.style.zIndex = ++z; f.classList.add("is-drag");
      f.classList.add("is-revealed"); tip.classList.remove("is-on");
    });
    f.addEventListener("pointermove", (e) => {
      if (!f.classList.contains("is-drag")) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      const W = mesa.clientWidth - f.offsetWidth * 0.4, H = mesa.clientHeight - f.offsetHeight * 0.4;
      f.style.left = Math.max(-f.offsetWidth * 0.4, Math.min(W, ox + dx)) + "px";
      f.style.top = Math.max(-f.offsetHeight * 0.4, Math.min(H, oy + dy)) + "px";
      f.style.setProperty("--tilt", Math.max(-8, Math.min(8, e.movementX)) + "deg");
    });
    const drop = () => { f.classList.remove("is-drag"); f.style.setProperty("--tilt", "0deg"); };
    f.addEventListener("pointerup", drop); f.addEventListener("pointercancel", drop);
    mesa.appendChild(f);
  });
  view.appendChild(mesa);
})();

function openLab(i) { openBox(LAB[i]); }

/* =========================================================
   VISOR DE FANZINE — se ven las primeras páginas; el resto, borrosas y bloqueadas
   En contenido.js: fanzine: { carpeta: "media/lab/fanzine", paginas: 44, libres: 6 }
   Archivos: p-01.jpg … (abiertas) y lock-07.jpg … (borrosas)
   ========================================================= */
let FZ = null, fzPos = 0;
const fzSingle = () => window.matchMedia("(max-width: 800px)").matches;
function fzSrc(n) {
  const f = FZ.fanzine, nn = String(n).padStart(2, "0");
  return `${f.carpeta}/${n <= f.libres ? "p" : "lock"}-${nn}.jpg`;
}
function fzSpreads() {   // portada sola, luego dobles páginas (en móvil, de una en una)
  const total = FZ.fanzine.paginas, out = [];
  if (fzSingle()) { for (let n = 1; n <= total; n++) out.push([n]); return out; }
  out.push([1]);
  for (let n = 2; n <= total; n += 2) out.push(n + 1 <= total ? [n, n + 1] : [n]);
  return out;
}
const FZ_LOCK = $("fzLock");
function fzRender() {
  const f = FZ.fanzine, spreads = fzSpreads();
  fzPos = Math.max(0, Math.min(fzPos, spreads.length - 1));
  const pages = spreads[fzPos];
  const box = $("fzSpread");
  $("fz").querySelector(".fz__stage").appendChild(FZ_LOCK);   // lo rescata antes de vaciar las páginas
  box.replaceChildren();
  box.classList.toggle("is-single", pages.length === 1);
  pages.forEach((n) => {
    const pg = el("figure", "fz__page" + (n > f.libres ? " is-locked" : ""));
    pg.appendChild(Object.assign(document.createElement("img"), { src: fzSrc(n), alt: `Página ${n}`, draggable: false }));
    box.appendChild(pg);
  });
  const locked = pages.some((n) => n > f.libres);
  FZ_LOCK.hidden = !locked;
  // el aviso se coloca encima de la primera página bloqueada (no tapa las abiertas)
  const firstLocked = box.querySelector(".fz__page.is-locked");
  (firstLocked || $("fz").querySelector(".fz__stage")).appendChild(FZ_LOCK);
  $("fzCount").textContent = `${pages.map(pad).join("–")} / ${pad(f.paginas)}`;
  $("fzPrev").disabled = fzPos === 0;
  $("fzNext").disabled = fzPos === spreads.length - 1;
  $("fzThumbs").querySelectorAll("button").forEach((t) => t.classList.toggle("is-on", pages.includes(+t.dataset.n)));
}
function openFanzine(x) {
  FZ = x; fzPos = 0;
  const f = x.fanzine;
  $("fzTitle").textContent = x.titulo;
  $("fzMeta").textContent = [x.tipo, x.año, `${f.paginas} páginas`].filter(Boolean).join(" · ");
  $("fzLockText").textContent = `Aquí puedes ver las ${f.libres} primeras páginas. Si quieres verlo entero, escríbeme y te lo enseño.`;
  const th = $("fzThumbs"); th.replaceChildren();
  for (let n = 1; n <= f.paginas; n++) {
    const b = el("button", "fz__thumb" + (n > f.libres ? " is-locked" : ""));
    b.dataset.n = n;
    b.appendChild(Object.assign(document.createElement("img"), { src: fzSrc(n), alt: "", loading: "lazy" }));
    b.addEventListener("click", () => { fzPos = fzSpreads().findIndex((s) => s.includes(n)); fzRender(); });
    th.appendChild(b);
  }
  $("fz").hidden = false;
  fzRender();
}
function closeFanzine() { $("fz").hidden = true; }
$("fzPrev").addEventListener("click", () => { fzPos--; fzRender(); });
$("fzNext").addEventListener("click", () => { fzPos++; fzRender(); });
$("fzClose").addEventListener("click", closeFanzine);
window.addEventListener("keydown", (e) => {
  if ($("fz").hidden) return;
  if (e.key === "ArrowRight") { fzPos++; fzRender(); }
  if (e.key === "ArrowLeft") { fzPos--; fzRender(); }
  if (e.key === "Escape") closeFanzine();
});
window.addEventListener("resize", () => { if (!$("fz").hidden) fzRender(); });
// deslizar en móvil
let fzX = null;
$("fzSpread").addEventListener("touchstart", (e) => (fzX = e.touches[0].clientX), { passive: true });
$("fzSpread").addEventListener("touchend", (e) => {
  if (fzX === null) return;
  const d = fzX - e.changedTouches[0].clientX;
  if (Math.abs(d) > 40) { fzPos += d > 0 ? 1 : -1; fzRender(); }
  fzX = null;
});
// "Escríbeme": abre el formulario con el mensaje ya escrito
$("fzCta").addEventListener("click", () => {
  closeFanzine();
  setTimeout(() => {
    const t = document.querySelector('#form textarea[name="mensaje"]');
    if (t && !t.value) t.value = `Hola Santi, me gustaría ver «${FZ.titulo}» entero.`;
    pickTipo();
  }, 50);
});
// marca "Fanzine" en el formulario (o "Otro" si no existe esa opción)
function pickTipo() {
  const rs = [...document.querySelectorAll('#form input[name="tipo"]')];
  const r = rs.find((r) => /fanzine/i.test(r.value)) || rs.find((r) => /otro/i.test(r.value));
  if (r) r.checked = true;
}
/* Ampliación genérica (piezas del Lab y fotos de behind the scenes) */
function openBox(x) {
  const m = $("labBoxMedia"); m.replaceChildren(mediaNode(x.media, x.color, { autoplay: true }));
  const v = m.querySelector("video"); if (v) { v.controls = true; v.muted = false; v.play().catch(() => {}); }
  $("labBox").classList.toggle("is-bts", !!x.bts);
  $("labBoxTitle").textContent = x.titulo;
  $("labBoxMeta").textContent = x.meta || [x.tipo, x.año].filter(Boolean).join(" · ");
  $("labBoxText").textContent = x.texto || "";
  const a = $("labBoxLink");
  a.hidden = !x.enlace; if (x.enlace) a.href = x.enlace;
  $("labBox").hidden = false;
}
function closeLab() { $("labBox").hidden = true; $("labBoxMedia").replaceChildren(); }
$("labBoxClose").addEventListener("click", closeLab);
$("labBox").addEventListener("click", (e) => { if (e.target === $("labBox")) closeLab(); });

/* =========================================================
   VÍDEO COMPLETO (YouTube)
   ========================================================= */
function youtubeId(url) {
  const m = (url || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
function openPlayer(url) {
  const id = youtubeId(url);
  if (!id) return;
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.allow = "autoplay; fullscreen; picture-in-picture";
  f.allowFullscreen = true;
  $("playerBox").replaceChildren(f);
  $("player").hidden = false;
}
function closePlayer() { $("player").hidden = true; $("playerBox").replaceChildren(); }
$("playerClose").addEventListener("click", closePlayer);
$("player").addEventListener("click", (e) => { if (e.target === $("player")) closePlayer(); });

/* =========================================================
   CONTACTO (Netlify Forms)
   ========================================================= */
$("contactoTitulo").textContent = C.contactoTitulo;
$("contactoIntro").textContent = C.contactoIntro;
function chips(id, name, items) {
  items = list(items);
  if (!items.length) { $(id).closest("fieldset").hidden = true; return; }
  items.forEach((t, k) => {
    const l = el("label", "chip");
    const i = Object.assign(document.createElement("input"), { type: "radio", name, value: t });
    if (k === 0 && name === "tipo") i.required = true;
    l.append(i, el("span", null, t));
    $(id).appendChild(l);
  });
}
chips("chipsTipo", "tipo", C.tiposProyecto);
chips("chipsPresupuesto", "presupuesto", C.presupuestos);

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target, status = $("formStatus"), btn = form.querySelector("button");
  const data = new FormData(form);

  // Sin Formspree configurado: abre el correo con el mensaje ya escrito
  if (!C.formspree) {
    const cuerpo = [...data.entries()].filter(([k, v]) => !k.startsWith("_") && v).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Nuevo proyecto")}&body=${encodeURIComponent(cuerpo)}`;
    return;
  }

  btn.disabled = true; status.textContent = "Enviando…";
  try {
    const res = await fetch(C.formspree, { method: "POST", headers: { Accept: "application/json" }, body: data });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = C.mensajeEnviado;
  } catch {
    status.textContent = "No se ha podido enviar. Escríbeme a " + C.email;
  } finally { btn.disabled = false; }
});

/* =========================================================
   ROUTER (#home, #works, #works/nombre, #lab, #info, #contacto)
   ========================================================= */
const VIEWS = ["home", "works", "lab", "info", "contacto"];
function route() {
  let [view, sub] = (location.hash.replace("#", "") || "home").split("/");
  if (view === "about") view = "info";   // #about y #info llevan a la misma página
  let v = VIEWS.includes(view) ? view : "home";
  if (v === "works" && sub) {
    const i = PROJECTS.findIndex((p) => slug(p.titulo) === sub);
    if (i >= 0) { renderCase(i); v = "case"; }
  }
  body.dataset.view = v;
  if (v === "info") requestAnimationFrame(sizeAbout);
  body.classList.remove("preview-on", "cursor-on");
  if (v !== "case") $("caseBody").replaceChildren();   // para el vídeo al salir
  document.querySelectorAll(".nav a[data-view]").forEach((a) => a.classList.toggle("is-on", a.dataset.view === (v === "case" ? "works" : v)));
  if (v === "home") setHome(Math.max(current, 0));
}
window.addEventListener("hashchange", route);

/* =========================================================
   CURSOR — nombre del proyecto (Home) / miniatura (Works)
   ========================================================= */
const cursor = $("cursor");
let mx = 0, my = 0, cx = 0, cy = 0, px = 0, py = 0, idle = null;

function updateCursorText() {
  const p = FEATURED[current];
  if (body.dataset.view !== "home" || !p) { body.classList.remove("cursor-on"); return false; }
  if ($("cursorName").textContent !== p.titulo) {
    $("cursorName").textContent = p.titulo;
    cursor.classList.remove("pop"); void cursor.offsetWidth; cursor.classList.add("pop");
  }
  $("cursorSub").hidden = false;
  return true;
}
window.addEventListener("pointermove", (e) => {
  mx = e.clientX; my = e.clientY;
  if (!updateCursorText()) return;
  body.classList.add("cursor-on");
  clearTimeout(idle);
  idle = setTimeout(() => body.classList.remove("cursor-on"), 1400);
});
document.documentElement.addEventListener("pointerleave", () => body.classList.remove("cursor-on", "preview-on"));
(function loop() {
  cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
  px += (mx - px) * 0.12; py += (my - py) * 0.12;
  cursor.style.transform = `translate(${cx + 18}px, ${cy + 14}px)`;
  preview.style.transform = `translate(${px + 24}px, ${py - 90}px)`;
  requestAnimationFrame(loop);
})();

route();
