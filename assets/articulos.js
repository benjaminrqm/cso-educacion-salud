/*
  ARTÍCULOS · Educación en Salud · Clínica Sol Oriente
  ---------------------------------------------------
  Cada artículo es un objeto. Para agregar uno nuevo, copia un bloque completo y cambia los datos.
  - id:          texto corto sin espacios ni tildes (se usa en la URL: articulo.html?id=...)
  - imagen:      ruta a la foto principal (img/articulos/...). Si queda vacía se muestra un fondo de marca.
  - especialista.foto: ruta a la foto del especialista (img/especialistas/...). Si queda vacía se muestran sus iniciales.
  - cuerpo:      lista de bloques. Tipos: {p:"párrafo"}, {h:"subtítulo"}, {lista:["a","b"]}, {cita:"frase del especialista"}
  Los textos marcados como [CONTENIDO DE EJEMPLO] se reemplazan por las 3 noticias reales.
*/
window.ARTICULOS = [
  {
    id: "articulo-1",
    categoria: "Imagenología",
    titulo: "Resonancia musculoesquelética: qué es y cómo prepararte para tu examen",
    bajada: "Te explicamos paso a paso cómo es el examen, cuánto dura y qué necesitas llevar.",
    fecha: "2026-12-07",
    lectura: 3,
    imagen: "",
    ejemplo: true,
    especialista: {
      nombre: "[Nombre del especialista]",
      cargo: "Médico radiólogo",
      especialidad: "Imagenología",
      foto: ""
    },
    cuerpo: [
      { p: "[CONTENIDO DE EJEMPLO] Si tu médico te pidió una resonancia, es normal tener dudas. Saber qué va a pasar antes, durante y después del examen te ayuda a llegar con más tranquilidad." },
      { h: "¿Qué es una resonancia musculoesquelética?" },
      { p: "Es un examen de imágenes que permite ver con detalle músculos, tendones, ligamentos y articulaciones. No usa radiación: funciona con un campo magnético y ondas de radio." },
      { h: "¿Cómo prepararte?" },
      { lista: [
        "Llega 15 minutos antes de tu hora con tu orden médica y tu cédula de identidad.",
        "Avisa si tienes marcapasos, implantes metálicos o si estás embarazada.",
        "Usa ropa cómoda y sin elementos metálicos.",
        "Si tienes exámenes anteriores de la misma zona, tráelos."
      ]},
      { h: "¿Cuánto dura?" },
      { p: "Depende de la zona a estudiar. En general, entre 20 y 40 minutos [confirmar dato]. Durante el examen te pediremos que te mantengas quieto para que las imágenes salgan nítidas." },
      { cita: "Lo más importante es que llegues tranquilo. Te explicamos cada paso y, al terminar, revisamos tus imágenes con calma." },
      { h: "Después del examen" },
      { p: "Puedes retomar tus actividades de inmediato. Un médico radiólogo analiza tus imágenes y emite el informe, que puedes revisar con tu médico tratante." }
    ]
  },
  {
    id: "articulo-2",
    categoria: "Kinesiología",
    titulo: "Dolor lumbar: cuándo consultar y cómo te puede ayudar la kinesiología",
    bajada: "Señales a las que debes prestar atención y qué esperar de una evaluación kinesiológica.",
    fecha: "2026-12-04",
    lectura: 3,
    imagen: "",
    ejemplo: true,
    especialista: {
      nombre: "[Nombre del especialista]",
      cargo: "Kinesiólogo",
      especialidad: "Kinesiología",
      foto: ""
    },
    cuerpo: [
      { p: "[CONTENIDO DE EJEMPLO] El dolor en la zona baja de la espalda es una de las molestias más frecuentes. Muchas veces mejora en pocos días, pero hay casos en los que conviene consultar." },
      { h: "¿Cuándo consultar?" },
      { lista: [
        "Si el dolor dura más de una semana o va en aumento.",
        "Si se irradia hacia una pierna o sientes hormigueo.",
        "Si te impide realizar tus actividades diarias o dormir.",
        "Si aparece después de un golpe o una caída."
      ]},
      { h: "¿Qué hace el kinesiólogo?" },
      { p: "Evalúa cómo te mueves, identifica qué está generando la molestia y diseña un plan de ejercicios adaptado a ti. El objetivo es que recuperes tu movilidad y aprendas a cuidar tu espalda en el día a día." },
      { cita: "Cada espalda es distinta. Por eso partimos conociéndote: tu trabajo, tu rutina y lo que necesitas volver a hacer." },
      { h: "Pequeños hábitos que ayudan" },
      { p: "Mantenerte activo, cuidar tu postura al levantar peso y hacer pausas si trabajas sentado son medidas simples que suman. Tu kinesiólogo te indicará cuáles son las adecuadas para tu caso." }
    ]
  },
  {
    id: "articulo-3",
    categoria: "Medicina general",
    titulo: "Chequeo preventivo: qué exámenes considerar según tu edad",
    bajada: "Una guía simple para conversar con tu médico sobre tus controles anuales.",
    fecha: "2026-12-01",
    lectura: 2,
    imagen: "",
    ejemplo: true,
    especialista: {
      nombre: "[Nombre del especialista]",
      cargo: "Médico cirujano",
      especialidad: "Medicina general",
      foto: ""
    },
    cuerpo: [
      { p: "[CONTENIDO DE EJEMPLO] Un chequeo preventivo permite detectar a tiempo condiciones que muchas veces no dan síntomas. Es una conversación con tu médico sobre tu salud, tus antecedentes y tus hábitos." },
      { h: "¿Por qué hacerlo?" },
      { p: "Porque te permite conocer tu estado de salud y tomar decisiones informadas. La frecuencia y los exámenes dependen de tu edad, tus antecedentes familiares y tu estilo de vida." },
      { h: "Exámenes que se suelen considerar" },
      { lista: [
        "Presión arterial y peso.",
        "Glicemia y perfil lipídico.",
        "Exámenes específicos según edad y sexo, indicados por tu médico."
      ]},
      { cita: "Un chequeo es una oportunidad para conversar sin apuro. Te escuchamos y te explicamos tus resultados con palabras simples." },
      { h: "Agenda tu control" },
      { p: "Tu médico te indicará qué exámenes necesitas y cada cuánto repetirlos. Atendemos Fonasa e Isapre." }
    ]
  }
];
