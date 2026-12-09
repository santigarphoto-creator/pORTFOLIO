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
  // Dirección de tu formulario en Formspree, p. ej. "https://formspree.io/f/abcdwxyz"
  // (si lo dejas vacío, el botón Enviar abre tu correo con el mensaje ya escrito)
  formspree: "https://formspree.io/f/xkjbordb",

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
  //   bts:         fotos de móvil del rodaje (behind the scenes), con pie opcional:
  //                ["media/bts/sonorama-1.jpg", { src: "media/bts/sonorama-2.jpg", texto: "4 a.m., montando el directo" }]
  //   color:       color provisional mientras no haya vídeo ni fotos
  proyectos: [
    {
      titulo: "La Casa", cliente: "Niños Bravos", año: 2026,
      rol: "Director creativo & filmmaker", formato: "Videoclip",
      video: "media/ninos-bravos-la-casa.mp4", youtube: "https://youtu.be/SLu8hDOxtGg",
      descripcion: ["Creación del mundo audiovisual de Niños Bravos desde su comienzo, desde la conceptualización de las ideas hasta la ejecución."],
      creditos: ["Dirección: Santi García"],
      fotos: [],
      bts: [],
      color: "#7A5A3E",
    },
    {
      titulo: "Mastica", cliente: "La Milagrosa", año: 2026,
      rol: "Dirección y edición", formato: "Videoclip",
      video: "media/la-milagrosa-mastica.mp4", youtube: "https://www.youtube.com/watch?v=PvvLfOSNbQU",
      descripcion: ["Dirección de su videoclip «Mastica», focus track de su último disco, «Necesito estímulos»."],
      creditos: ["Dirección: Santi García", "DOP: Luissupertramp", "Producción: Juan Almansa"],
      fotos: [],
      bts: [],
      color: "#0B5FA8",
    },
    {
      titulo: "Sonorama", cliente: "Sonorama Ribera", año: 2026,
      rol: "Dirección, grabación y edición", formato: "Festival",
      video: "media/sonorama-ribera-26.mp4", youtube: "https://www.youtube.com/watch?v=y5hn5YL9OI0",
      descripcion: [
        "Dirección del equipo audiovisual oficial de Sonorama Ribera 2026: montaje de piezas en directo durante el festival y aftermovie final.",
        "Sonorama buscaba transmitir la esencia del festival en sus piezas de vídeo, y llevamos el alma del festival a la imagen.",
      ],
      creditos: [
        "Dirección: Santi García",
        "Producción: Lola Navalón",
        "Cámaras: Luissupertramp, Ana Scast, Patricia Ruiz y Santi García",
        "Edición: Luissupertramp, Ana Scast, Patricia Ruiz y Santi García",
      ],
      fotos: [],
      bts: [],
      color: "#8A2A2A",
    },
    {
      titulo: "El Camino", cliente: "Mr. Kilombo", año: 2026,
      rol: "Dirección", formato: "Videoclip",
      video: "media/mr-kilombo-el-camino.mp4", youtube: "",
      descripcion: [], creditos: [], fotos: [], bts: [],
      color: "#6B4A2E",
    },
    {
      titulo: "Tan lejos", cliente: "Lola Navalón", año: 2026,
      rol: "", formato: "Videoclip",
      video: "media/lola-navalon-tan-lejos.mp4", youtube: "",
      descripcion: [], creditos: [], fotos: [], bts: [],
      color: "#B0705A",
    },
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
