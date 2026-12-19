export type ServiceSeo = {keyword:string;intro:string;audience:string;benefits:string[];process:string[];faq:[string,string][]};
export const serviceSeo:Record<string,ServiceSeo> = {
  "asesoramiento-digital": {
    keyword: 'Asesoramiento digital para emprendedores en Argentina',
    intro: 'Asesoramiento para redes sociales, sitios web y emprendimientos digitales. Por USD 65 revisamos tu caso y definimos juntos qué priorizar.',
    audience: 'Podés consultar si recién estás armando tu proyecto o si ya vendés y querés entender qué mejorar.',
    benefits: [
      'Redes sociales. Qué publicar y cómo presentar tu propuesta.',
      'Sitios web. Qué cambiar para que sea más fácil consultar o comprar.',
      'Emprendimientos digitales. Cómo probar una idea antes de invertir.',
    ],
    process: [
      'Escribinos por WhatsApp y contanos qué decisión querés tomar.',
      'Coordinamos la consulta y revisamos tu punto de partida.',
      'Comparamos opciones y ordenamos los próximos pasos por prioridad.',
    ],
    faq: [
      ['¿Cuánto cuesta el asesoramiento?', 'El valor es de USD 65 por consulta.'],
      ['¿Puedo consultar si todavía no tengo una web ni redes?', 'Sí. Podemos partir de tu idea, identificar a quién querés llegar y elegir qué canal probar primero.'],
      ['¿Qué preparo para la consulta?', 'Traé tus preguntas y, si ya tenés redes o un sitio web, compartinos los enlaces para revisarlos.'],
      ['¿Incluye la implementación?', 'La consulta cubre el análisis y las recomendaciones. Si querés que implementemos los cambios, lo cotizamos por separado.'],
    ],
  },
  "landing-qr": {
    "keyword": "Diseño de landing pages en Argentina",
    "intro": "Convertí una presentación breve en un punto de contacto claro. Una landing page combina mensaje, propuesta y acción para que una persona pueda conocerte desde un enlace o escaneando un QR.",
    "audience": "Ideal para emprendedores, profesionales, ferias y negocios que necesitan presentar una oferta sin desarrollar un sitio de muchas páginas.",
    "benefits": [
      "Una propuesta fácil de consultar desde el celular",
      "Contacto directo por WhatsApp o formulario",
      "Tarjetas con QR que llevan a la misma experiencia digital"
    ],
    "process": [
      "Definimos el objetivo de la landing y el mensaje principal.",
      "Diseñamos la página y la tarjeta QR con tu identidad.",
      "Probamos los enlaces, el formulario o WhatsApp y los accesos móviles."
    ],
    "faq": [
      [
        "¿Cuál es la diferencia entre una landing y una web corporativa?",
        "Una landing se concentra en una oferta o acción; una web corporativa puede presentar varias secciones o páginas para distintos públicos."
      ],
      [
        "¿El código QR queda vinculado a mi página?",
        "Sí, el diseño de la tarjeta incorpora un QR que dirige a la dirección acordada para la landing."
      ],
      [
        "¿Incluye impresión de tarjetas?",
        "No. Entregamos archivos listos para imprenta y versión digital; la impresión se cotiza aparte."
      ]
    ]
  },
  "menu-qr": {
    "keyword": "Menú digital QR para restaurantes",
    "intro": "Hacé que tu carta esté disponible al instante desde cualquier celular. Un menú online ordena platos, descripciones y precios para que tus clientes encuentren lo que buscan sin descargar archivos.",
    "audience": "Pensado para restaurantes, cafeterías, bares y otros locales gastronómicos que necesitan actualizar sus opciones de manera práctica.",
    "benefits": [
      "Acceso simple con QR en mesas o mostrador",
      "Información legible en pantallas chicas",
      "Actualización de productos y precios según el alcance contratado"
    ],
    "process": [
      "Organizamos categorías, platos y precios.",
      "Diseñamos un menú responsive con la identidad del local.",
      "Probamos el acceso por QR y explicamos cómo realizar actualizaciones."
    ],
    "faq": [
      [
        "¿El menú se puede ver sin instalar una aplicación?",
        "Sí. El cliente accede desde el navegador de su celular mediante el QR o un enlace."
      ],
      [
        "¿Puedo cambiar precios y productos?",
        "El servicio incluye edición de productos y precios y una guía de uso según la solución implementada."
      ],
      [
        "¿Incluye pedidos y cobro online?",
        "No en el alcance base. Los cobros, comandas y gestión de mesas son desarrollos adicionales."
      ]
    ]
  },
  "web-agenda": {
    "keyword": "Sistema de turnos online y página web con reservas",
    "intro": "Tu cliente elige un horario disponible y confirma su turno sin coordinar cada detalle por mensajes. Combinamos una página profesional con una agenda digital para simplificar las reservas.",
    "audience": "Una solución especialmente útil para profesionales independientes, consultorios, servicios personalizados y negocios que trabajan con horarios.",
    "benefits": [
      "Reservas disponibles desde el sitio web",
      "Disponibilidad y duración de turnos configurables",
      "Confirmaciones por correo electrónico"
    ],
    "process": [
      "Definimos los servicios y la modalidad de atención.",
      "Configuramos el sitio y la agenda de un profesional.",
      "Probamos reservas y confirmaciones antes de publicarlo."
    ],
    "faq": [
      [
        "¿La agenda evita que dos personas reserven el mismo horario?",
        "La disponibilidad se administra según las reglas y funciones de la plataforma de agenda seleccionada."
      ],
      [
        "¿Incluye más de un profesional?",
        "El servicio base contempla un profesional. Se puede presupuestar una ampliación."
      ],
      [
        "¿Los recordatorios se envían por WhatsApp?",
        "Los recordatorios por WhatsApp se presupuestan como integración adicional."
      ]
    ]
  },
  "web-corporativa": {
    "keyword": "Diseño web profesional para empresas en Argentina",
    "intro": "Tu sitio institucional es un espacio propio para presentar qué hace tu empresa, generar confianza y facilitar consultas. Diseñamos experiencias responsive con una identidad clara y un recorrido pensado para el contacto.",
    "audience": "Ideal para pymes, empresas de servicios y marcas que necesitan explicar su propuesta profesionalmente y tener presencia online propia.",
    "benefits": [
      "Presentación clara de servicios y diferenciales",
      "Diseño adaptable a computadoras y celulares",
      "Puntos de contacto y medición inicial de visitas"
    ],
    "process": [
      "Relevamos objetivos, público, identidad y contenidos.",
      "Diseñamos y desarrollamos hasta cinco páginas según el alcance.",
      "Probamos navegación, visualización móvil y vías de contacto antes del lanzamiento."
    ],
    "faq": [
      [
        "¿En qué se diferencia de una landing page?",
        "Una web corporativa permite desarrollar varias páginas y explicar en profundidad la empresa, los servicios y sus vías de contacto."
      ],
      [
        "¿La web incluye SEO?",
        "Incluye una configuración SEO básica; el posicionamiento orgánico continuado requiere una estrategia y trabajo adicional."
      ],
      [
        "¿Incluye dominio y hosting?",
        "No. El dominio y el alojamiento se cotizan por separado."
      ]
    ]
  },
  "tienda-online": {
    "keyword": "Diseño de tiendas online en Argentina",
    "intro": "Llevá tu catálogo a una experiencia de compra ordenada. Configuramos una tienda online sobre una plataforma existente, con fichas de producto, carrito, pagos y opciones de envío compatibles.",
    "audience": "Para comercios y emprendedores que quieren comenzar a vender online o renovar la presentación de su catálogo digital.",
    "benefits": [
      "Productos organizados para facilitar la compra",
      "Proceso de pedido con pagos y envíos compatibles",
      "Diseño adaptable a móviles y capacitación inicial"
    ],
    "process": [
      "Elegimos y configuramos la plataforma según el alcance.",
      "Organizamos categorías y cargamos hasta treinta productos con el material recibido.",
      "Probamos una compra completa y entregamos una capacitación breve."
    ],
    "faq": [
      [
        "¿Desarrollan una plataforma ecommerce desde cero?",
        "El paquete base configura una plataforma ecommerce existente. Los desarrollos a medida se cotizan por separado."
      ],
      [
        "¿Cuántos productos incluye la carga inicial?",
        "Hasta treinta productos con información e imágenes provistas por el cliente."
      ],
      [
        "¿Incluye las comisiones de medios de pago?",
        "No. Las comisiones, el abono de la plataforma y otros costos de terceros se pagan aparte."
      ]
    ]
  },
  "mercado-libre": {
    "keyword": "Optimización de publicaciones en Mercado Libre",
    "intro": "Una publicación clara ayuda a que las personas entiendan qué están comprando. Revisamos títulos, atributos, descripciones e imágenes de tus productos para mejorar su presentación dentro de Mercado Libre.",
    "audience": "Para vendedores que ya publican productos y necesitan corregir información incompleta o mejorar la calidad de sus fichas.",
    "benefits": [
      "Títulos y atributos más claros",
      "Descripciones enfocadas en información útil",
      "Mejora básica de una imagen provista por publicación"
    ],
    "process": [
      "Auditamos hasta diez publicaciones existentes.",
      "Preparamos correcciones de contenido y mejoras visuales básicas.",
      "Entregamos material para cargar, checklist y una ronda de ajustes."
    ],
    "faq": [
      [
        "¿Garantizan aparecer primero en Mercado Libre?",
        "No. El posicionamiento depende de factores que no controlamos y no garantizamos posiciones ni ventas."
      ],
      [
        "¿El servicio incluye administrar mi cuenta?",
        "No. El paquete se concentra en optimizar las publicaciones acordadas."
      ],
      [
        "¿Incluye fotografía de productos?",
        "No. Trabajamos con fotos provistas; la producción fotográfica se cotiza aparte."
      ]
    ]
  },
  "meta-ads": {
    "keyword": "Gestión de Meta Ads: publicidad en Instagram y Facebook",
    "intro": "Mostrá tu marca frente a públicos relevantes mediante campañas en Facebook e Instagram. Planificamos anuncios, configuramos la cuenta y realizamos ajustes basados en resultados medibles.",
    "audience": "Para empresas y emprendedores que buscan generar consultas, presentar productos o aumentar el alcance de sus propuestas mediante pauta digital.",
    "benefits": [
      "Planificación de campañas alineadas a objetivos",
      "Configuración de públicos, textos y presupuestos",
      "Revisión semanal e informe mensual"
    ],
    "process": [
      "Analizamos la oferta, el objetivo y la cuenta publicitaria.",
      "Configuramos hasta tres campañas activas con el material disponible.",
      "Revisamos los resultados y proponemos optimizaciones periódicas."
    ],
    "faq": [
      [
        "¿El presupuesto de anuncios está incluido?",
        "No. El dinero destinado a anuncios se paga directamente a la plataforma y es adicional a nuestros honorarios."
      ],
      [
        "¿Incluye diseño de piezas para anuncios?",
        "El alcance base utiliza piezas provistas. La creación de gráficas y videos nuevos se cotiza aparte."
      ],
      [
        "¿Pueden garantizar cierta cantidad de ventas?",
        "No. Los resultados dependen de la oferta, la competencia, la inversión y otros factores. Trabajamos con medición y ajustes."
      ]
    ]
  },
  "google-ads": {
    "keyword": "Gestión de Google Ads en Argentina",
    "intro": "Conectá tu oferta con personas que ya están buscando productos o servicios como los tuyos. Configuramos campañas de búsqueda con palabras clave, anuncios y seguimiento de conversiones básicas.",
    "audience": "Para negocios que necesitan captar demanda existente en Google y dirigir consultas hacia su web, landing page o canal comercial.",
    "benefits": [
      "Campañas enfocadas en búsquedas relevantes",
      "Selección de palabras clave y términos negativos",
      "Monitoreo periódico y reporte de rendimiento"
    ],
    "process": [
      "Definimos búsquedas objetivo y medimos las conversiones posibles.",
      "Configuramos hasta tres campañas de búsqueda con anuncios y términos negativos.",
      "Analizamos consultas, presupuesto y rendimiento para realizar ajustes semanales."
    ],
    "faq": [
      [
        "¿Google Ads y SEO son lo mismo?",
        "No. Google Ads es publicidad paga; el SEO busca mejorar la visibilidad en resultados orgánicos."
      ],
      [
        "¿La inversión publicitaria está incluida en los honorarios?",
        "No. La inversión en anuncios se paga por separado."
      ],
      [
        "¿Incluye campañas de Shopping o YouTube?",
        "No en el paquete base de búsqueda. Se presupuestan según los objetivos del proyecto."
      ]
    ]
  }
};
