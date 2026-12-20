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
  tiposProyecto: ["Dirección Creativa", "Vídeo", "Foto", "Fanzine", "Otro"],
  mensajeEnviado: "¡Gracias! Lo he recibido y te escribo muy pronto.",
  // Dirección de tu formulario en Formspree, p. ej. "https://formspree.io/f/abcdwxyz"
  // (si lo dejas vacío, el botón Enviar abre tu correo con el mensaje ya escrito)
  formspree: "https://formspree.io/f/xkjbordb",

  // ---------- Página About ----------
  presentacion: "Hola, soy Santi García. Igual nos conocemos o igual no. Dedico mi tiempo a tratar de encontrar formas creativas de contar lo ordinario, espero que te guste lo que ves.",
  fotoAbout: "about.jpg",
  servicios: ["Dirección Creativa", "Fotografía", "Vídeo", "Edición", "Motion Graphics", "Diseño Gráfico", "IA generativa"],
  // CV para descargar desde About: al pulsar, se elige idioma. Deja "" en uno para quitarlo.
  cv: { es: "cv-santi-garcia-es.pdf", en: "cv-santi-garcia-en.pdf" },
  clientes: ["Sonorama", "Niños", "La Milagrosa", "Siloé", "Javypablo", "Mr.Kilombo"],

  // ---------- Portada ----------
  // En la portada salen los proyectos con destacado: true (máximo 5). En Works salen todos.
  textoScroll: "Scrollea entre mis proyectos destacados",
  textoScrollMovil: "Desliza entre mis proyectos destacados",

  // ---------- Works ----------
  worksIntro: "Una selección de proyectos de dirección creativa, vídeo y foto.",

  // ---------- Proyectos ----------
  // Campos de cada proyecto (solo titulo es obligatorio; lo que dejes vacío no se muestra):
  //   titulo, cliente, año (un año, 2025, o un periodo entre comillas, "2023–Hoy")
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
  //   destacado:   true → sale en la portada (máx. 5). Si no, solo en Works
  //   categoria:   "video", "foto" o "diseño" (para los filtros de Works)
  //   portada:     imagen principal para proyectos de foto o diseño, p. ej. "media/cartel.jpg"
  //   checklist:   lista de tareas que sale al lado de la descripción ("Qué hicimos"), p. ej. ["Guion", "Rodaje", "Edición"]
  //   piezas:      más trabajos para el mismo cliente. Cada uno:
  //                { titulo: "Nombre", formato: "Videoclip", año: 2025, video: "media/x.mp4", youtube: "https://…" }
  //
  // Ejemplo de proyecto de FOTO o DISEÑO (sin vídeo):
  //   { titulo: "Gira 2026", cliente: "Siloé", año: 2026, rol: "Fotografía", formato: "Fotografía de gira",
  //     categoria: "foto", portada: "media/siloe-1.jpg",
  //     fotos: ["media/siloe-1.jpg", "media/siloe-2.jpg", "media/siloe-3.jpg"] },
  proyectos: [
    {
      titulo: "La Casa", cliente: "Niños", año: "2023–Hoy",
      rol: "Director creativo & filmmaker", formato: "Dirección creativa + Vídeo + Foto",
      video: "media/ninos-bravos-la-casa.mp4", youtube: "https://youtu.be/SLu8hDOxtGg",
      descripcion: ["Creación del mundo audiovisual de Niños desde su comienzo, desde la conceptualización de las ideas hasta la ejecución."],
      creditos: ["Dirección: Santi García"],
      fotos: [],
      bts: [],
      destacado: true, categoria: "video",
      piezas: [],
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
      destacado: true, categoria: "video",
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
      checklist: [
        "Comunicación con Sonorama",
        "Organización de cámaras por escenarios (más de 5 escenarios)",
        "Organización de edición y descansos",
        "Grabación y edición durante el festival",
        "Entrega de materiales",
        "Entrega de brutos ordenados",
        "Disfrutar de buena música",
      ],
      creditos: [
        "Dirección: Santi García",
        "Producción: Lola Navalón",
        "Cámaras: Luissupertramp, Ana Scast, Patricia Ruiz y Santi García",
        "Edición: Luissupertramp, Ana Scast, Patricia Ruiz y Santi García",
      ],
      fotos: [],
      bts: ["media/bts/sonorama-1.jpg", "media/bts/sonorama-2.jpg", "media/bts/sonorama-3.jpg", "media/bts/sonorama-4.jpg", "media/bts/sonorama-5.jpg", "media/bts/sonorama-6.jpg", "media/bts/sonorama-7.jpg"],
      destacado: true, categoria: "video",
      color: "#8A2A2A",
    },
    {
      titulo: "El Camino", cliente: "Mr. Kilombo", año: 2026,
      rol: "Dirección", formato: "Videoclip",
      video: "media/mr-kilombo-el-camino.mp4", youtube: "",
      descripcion: [], creditos: [], fotos: [], bts: [],
      destacado: true, categoria: "video",
      piezas: [],
      color: "#6B4A2E",
    },
    {
      titulo: "Tan lejos", cliente: "Lola Navalón", año: 2026,
      rol: "", formato: "Videoclip",
      video: "media/lola-navalon-tan-lejos.mp4", youtube: "",
      descripcion: [], creditos: [], fotos: [], bts: [],
      destacado: true, categoria: "video",
      color: "#B0705A",
    },
  ],

  // ---------- Lab ----------
  labIntro: "Aquí me dedico a experimentar sin pensar en briefings.",
  // Campos de cada pieza:
  //   titulo, tipo (p. ej. "Foto", "Experimento", "Fanzine"), año
  //   media:  imagen o vídeo, p. ej. "media/lab-01.jpg" o "media/lab-02.mp4"
  //   tamaño: "grande", "mediano" o "pequeño"
  //   texto:  descripción corta (sale al abrirla)
  //   enlace: opcional, p. ej. a Instagram o Behance
  //   color:  provisional mientras no haya media
  //   fotos:  opcional, fotos sueltas que se pueden arrastrar y revelar en la mesa del Lab
  lab: [
    {
      titulo: "Un lugar llamado Bamako", tipo: "Fanzine", año: 2026, tamaño: "grande",
      media: "fanzine/p-01.jpg",
      // Texto que acompaña al fanzine (cada frase entre comillas es un párrafo):
      historia: [
        "Durante el mes de abril de 2026, mientras en Bamako (Mali) se producía uno de los atentados terroristas más sonados de la historia del país, me encontraba con mi cámara acompañando al grupo Niños en su visita al festival «Hola Bamako», dejándonos empapar por la cultura de su gente y su tradición musical.",
        "En este fanzine recojo algunos de los momentos del viaje. Cada ejemplar es único: algunas de sus páginas llevan intervención a mano, así que no hay dos iguales.",
      ],
      // recorte de prensa que acompaña al texto
      noticia: { imagen: "lab/noticia-ser.jpg", pie: "Cadena SER, 26 de abril de 2026" },
      // colofón opcional (letra pequeña), p. ej.: "A5, 44 páginas. Bamako, Mali, 2026."
      colofon: "",
      contacto: "¿Quieres una copia? Escríbeme",
      // fotos sueltas sobre la mesa del Lab: se arrastran y se "revelan" al tocarlas
      fotos: ["lab/foto-1.jpg", "lab/foto-2.jpg", "lab/foto-3.jpg", "lab/foto-4.jpg", "lab/foto-moto.jpg"],
      // visor: se ven las primeras "libres" páginas; el resto aparece bloqueado
      fanzine: { carpeta: "fanzine", paginas: 44, libres: 22 },
    },
  ],
};
