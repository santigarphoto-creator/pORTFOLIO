/* =========================================================
   CONTENIDO DE LA WEB
   Este es el único archivo que necesitas tocar para cambiar
   textos, enlaces y proyectos.

   Reglas básicas:
   · Cambia solo lo que está entre comillas "así".
   · No borres comas, llaves { } ni corchetes [ ].
   · Para añadir un proyecto, copia un bloque { ... }, pégalo
     debajo y cambia sus datos.
   ========================================================= */

window.CONTENIDO = {

  // ---------- General ----------
  tituloPestana: "Santi García",
  descripcionGoogle: "Director Creativo & filmmaker",
  logo: "Santi García",
  frase: "Director Creativo & filmmaker",

  // ---------- Contacto ----------
  email: "santigarphoto@gmail.com",
  instagram: "https://www.instagram.com/8santigar/",
  linkedin: "https://www.linkedin.com/in/santiago-garc%C3%ADa-arroyo/",

  // ---------- Página Contacto (formulario) ----------
  contactoTitulo: "Cuéntame tu proyecto",
  contactoIntro: "Te respondo en menos de 48 horas.",
  tiposProyecto: ["Dirección Creativa", "Vídeo", "Foto", "Otro"],
  mensajeEnviado: "¡Gracias! Lo he recibido y te escribo muy pronto.",

  // ---------- Página Info ----------
  presentacion: "Hola, soy Santi García, igual nos conocemos o igual no, dedico mi tiempo a tratar de encontrar formas creativas de contar lo ordinario, espero que te guste lo que ves.",
  servicios: ["Dirección Creativa", "Fotografía", "Vídeo"],
  clientes: ["Sonorama", "Niños Bravos", "La Milagrosa", "Siloé", "Javypablo", "Mr.Kilombo"],

  // ---------- Works ----------
  worksIntro: "Una selección de proyectos de dirección creativa, vídeo y foto.",

  // ---------- Proyectos ----------
  // Campos de cada proyecto (solo titulo es obligatorio; lo que dejes vacío no se muestra):
  //   titulo, cliente, año
  //   rol:         qué hiciste tú, p. ej. "Dirección creativa · Realización"
  //   formato:     p. ej. "Videoclip", "Campaña", "Aftermovie"
  //   video:       clip corto de fondo, p. ej. "media/holo.mp4"
  //   youtube:     enlace al vídeo completo (sale el botón "Ver vídeo completo")
  //   descripcion: uno o varios párrafos entre corchetes ["Párrafo 1", "Párrafo 2"]
  //   creditos:    lista "Puesto: Nombre", p. ej. ["Dirección: Santi García", "Música: Siloé"]
  //   fotos:       lista de imágenes, p. ej. ["media/holo-1.jpg", "media/holo-2.jpg"]
  //   color:       color provisional mientras no haya vídeo ni fotos
  proyectos: [
    {
      titulo: "Sonorama", cliente: "Sonorama Riebera", año: 2026,
      rol: "Dirección creativa · Grabación · Edición", formato: "Festival",
      video: "", youtube: "https://www.youtube.com/watch?v=y5hn5YL9OI0",
      descripcion: [
        "Aquí va la historia del proyecto: cuál era el reto, qué idea propusiste y cómo se resolvió.",
        "Un segundo párrafo opcional para el proceso, el rodaje o el resultado.",
      ],
      creditos: ["Dirección: Santi García", "Grabación: Luissupertramp, Ana Scast, Patricia Ruiz y Santi García", "Edición: Patricia Ruiz y Santi García", "Producción: Lola Navalón (Agencia Witis)"],
      fotos: ["#2A3F6E", "#13308F", "#4A6FB8"],
      color: "#3E5F9E",
    },
    {
      titulo: "Neural", cliente: "Neural Systems", año: 2026,
      rol: "Dirección · Edición", formato: "Videoclip",
      video: "", youtube: "",
      descripcion: ["Breve descripción del proyecto."],
      creditos: ["Dirección: Santi García"],
      fotos: [],
      color: "#13308F",
    },
    { titulo: "Flux",         cliente: "Flux Mobility",  año: 2025, rol: "Fotografía",          formato: "Campaña",    video: "", youtube: "", color: "#4A6FB8" },
    { titulo: "Ghost",        cliente: "Ghost Records",  año: 2025, rol: "Dirección creativa",  formato: "Videoclip",  video: "", youtube: "", color: "#2B2B33" },
    { titulo: "Pulse",        cliente: "Pulse Festival", año: 2025, rol: "Vídeo · Edición",     formato: "Aftermovie", video: "", youtube: "", color: "#0B5FA8" },
    { titulo: "Zero Latency", cliente: "ZL Studio",      año: 2024, rol: "Dirección",           formato: "Spot",       video: "", youtube: "", color: "#12809F" },
    { titulo: "Prism",        cliente: "Prism × Signal", año: 2024, rol: "Dirección creativa",  formato: "Campaña",    video: "", youtube: "", color: "#4636B8" },
    { titulo: "Signal",       cliente: "Signal Telecom", año: 2023, rol: "Fotografía",          formato: "Editorial",  video: "", youtube: "", color: "#0A1F7A" },
    { titulo: "Void",         cliente: "Void Magazine",  año: 2023, rol: "Fotografía",          formato: "Editorial",  video: "", youtube: "", color: "#17171B" },
    { titulo: "Photon",       cliente: "Photon Energy",  año: 2022, rol: "Dirección",           formato: "Spot",       video: "", youtube: "", color: "#6A86C4" },
  ],

  // ---------- Lab ----------
  labIntro: "Pruebas, proyectos personales y cosas que hago por el gusto de hacerlas.",
  // Campos de cada pieza:
  //   titulo, tipo (p. ej. "Foto", "Experimento", "Fanzine"), año
  //   media:  imagen o vídeo, p. ej. "media/lab-01.jpg" o "media/lab-02.mp4"
  //   tamaño: "grande", "mediano" o "pequeño"
  //   texto:  descripción corta (sale al abrirla)
  //   enlace: opcional, p. ej. a Instagram o Behance
  //   color:  provisional mientras no haya media
  lab: [
    { titulo: "Cromos",          tipo: "Experimento", año: 2026, tamaño: "grande",  media: "", texto: "Descripción corta de la pieza.", enlace: "", color: "#1F3B7A" },
    { titulo: "Noches de gira",  tipo: "Foto",        año: 2026, tamaño: "mediano", media: "", texto: "", enlace: "", color: "#2B2B33" },
    { titulo: "Fanzine A5",      tipo: "Editorial",   año: 2025, tamaño: "pequeño", media: "", texto: "", enlace: "", color: "#4A6FB8" },
    { titulo: "Loops",           tipo: "Motion",      año: 2025, tamaño: "mediano", media: "", texto: "", enlace: "", color: "#0B5FA8" },
    { titulo: "Retratos 35 mm",  tipo: "Foto",        año: 2025, tamaño: "mediano", media: "", texto: "", enlace: "", color: "#6A86C4" },
    { titulo: "Pruebas de luz",  tipo: "Experimento", año: 2024, tamaño: "grande",  media: "", texto: "", enlace: "", color: "#12809F" },
  ],
};
