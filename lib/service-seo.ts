export type ServiceSeo = {keyword:string;intro:string;audience:string;benefits:string[];process:string[];faq:[string,string][]};
export const serviceSeo:Record<string,ServiceSeo> = {
  'direccion-creativa': {
    keyword: 'Dirección creativa para anuncios de Instagram y Facebook',
    intro: '¿Conviene abrir el video con el precio o mostrar primero cómo funciona el producto? Probamos ambas ideas con una misma oferta.',
    audience: 'Para marcas que ya invierten en Meta y necesitan decidir qué producir en el próximo ciclo.',
    benefits: [
      'Una hipótesis por prueba',
      'Versiones para distintos públicos',
      'Decisiones basadas en consultas útiles'
    ],
    process: [
      'Elegimos un producto, un objetivo y un presupuesto.',
      'Editamos las versiones y acordamos qué cambia entre ellas.',
      'Contrastamos los anuncios con la calidad de las consultas y definimos la siguiente prueba.'
    ],
    faq: [
      [
        '¿En qué se diferencia de la gestión de Meta Ads?',
        'La gestión básica trabaja con piezas que ya tenés. Acá también ideamos los mensajes, escribimos los guiones y editamos las variantes.'
      ],
      [
        '¿Tengo que filmar de cero?',
        'Revisamos tu material y te indicamos qué tomas faltan. Si necesitás un rodaje, podemos presupuestarlo.'
      ]
    ]
  },
  'produccion-de-contenido': {
    keyword: 'Producción de contenido y edición de reels en Buenos Aires',
    intro: 'En una pizzería, el amasado, el horno y el primer corte pueden contar tres historias distintas. Planificamos las tomas antes de ir.',
    audience: 'Para locales, talleres y profesionales que quieren mostrar su trabajo sin frenar la operación cada semana.',
    benefits: [
      'Guiones que el equipo puede decir con naturalidad',
      'Material vertical listo para publicar',
      'Un calendario ligado a tus fechas de venta'
    ],
    process: [
      'Elegimos productos y preguntas frecuentes antes del rodaje.',
      'Grabamos planos de detalle, demostraciones y escenas de trabajo.',
      'Editamos, subtitulamos y ordenamos el material por fecha y formato.'
    ],
    faq: [
      [
        '¿Tengo que salir en cámara?',
        'Podemos filmar manos, productos, procesos o integrantes del equipo que quieran participar.'
      ],
      [
        '¿Pueden editar videos que ya grabé?',
        'Sí. Revisamos el material y cotizamos solo edición si ya tenés las tomas.'
      ]
    ]
  },
  'ventas-whatsapp': {
    keyword: 'Sistema de ventas y seguimiento por WhatsApp',
    intro: 'Cuando alguien pregunta por un equipo y queda en confirmar, el vendedor puede ver cuándo retomar la conversación y qué le ofreció.',
    audience: 'Para negocios que reciben consultas por redes y cierran pedidos por chat.',
    benefits: [
      'Consultas asignadas a un vendedor',
      'Presupuestos con fecha de seguimiento',
      'Motivos de pérdida visibles'
    ],
    process: [
      'Revisamos el recorrido de una consulta con ejemplos sin datos personales.',
      'Configuramos el registro en una planilla o CRM compatible y probamos las alertas.',
      'Entrenamos al equipo y revisamos las oportunidades que quedaron abiertas.'
    ],
    faq: [
      [
        '¿Responde un bot a mis clientes?',
        'El punto de partida son los recordatorios al equipo. Si necesitás respuestas automáticas, definimos los casos y cuándo interviene una persona.'
      ],
      [
        '¿Puedo seguir con mi número?',
        'Lo revisamos antes de avanzar. Algunas funciones dependen de la cuenta, el proveedor y las integraciones disponibles.'
      ]
    ]
  },
  'rentabilidad-publicitaria': {
    keyword: 'Auditoría de rentabilidad de campañas digitales',
    intro: 'Un anuncio con menos mensajes puede dejar más margen si atrae pedidos más rentables. Revisamos los números detrás de cada consulta.',
    audience: 'Para comercios que ya pautan y pueden compartir ventas, devoluciones y costos por producto.',
    benefits: [
      'Costo por venta registrada',
      'Margen después de pauta',
      'Operaciones sin atribuir identificadas'
    ],
    process: [
      'Acordamos qué costos descontar y cómo reconocer una venta.',
      'Comparamos las plataformas con los pedidos y separamos las coincidencias dudosas.',
      'Presentamos escenarios de inversión con sus límites y supuestos.'
    ],
    faq: [
      [
        '¿Hace falta un sistema de gestión?',
        'Podemos empezar con una planilla de ventas, costos y origen de la consulta.'
      ],
      [
        '¿Qué pasa con las ventas sin origen conocido?',
        'Las mostramos por separado. No las asignamos a un anuncio sin evidencia.'
      ]
    ]
  },
  'catalogos-inteligentes': {
    keyword: 'Automatización de catálogos y listas de precios',
    intro: 'Un mayorista puede cambiar el costo de una línea en Google Sheets y revisar el precio de venta antes de actualizar el catálogo.',
    audience: 'Para distribuidores, importadores y comercios con cambios frecuentes de precios o disponibilidad.',
    benefits: [
      'Una fuente de precios por producto',
      'Datos incompletos señalados antes de publicar',
      'Menos carga repetida para el equipo'
    ],
    process: [
      'Revisamos los códigos y las reglas de precios con una muestra.',
      'Probamos cambios, faltantes y productos sin stock en un entorno de prueba.',
      'Validamos el catálogo con vos y dejamos un registro de actualizaciones.'
    ],
    faq: [
      [
        '¿Se puede trabajar en dólares y pesos?',
        'Sí. Definimos juntos la fuente de cotización y qué hacer si el dato está desactualizado.'
      ],
      [
        '¿Puedo aprobar los cambios?',
        'Sí. Podemos separar la revisión de precios del paso de publicación.'
      ]
    ]
  },
  'clips-mercado-libre': {
    keyword: 'Producción de Clips para Mercado Libre',
    intro: '¿Qué trae la caja? ¿Cómo se conecta? ¿Entra en una mochila? Cada video responde una pregunta que puede frenar la compra.',
    audience: 'Para vendedores que necesitan explicar diferencias entre modelos o mostrar productos en uso.',
    benefits: [
      'Escala real del producto',
      'Detalle de accesorios incluidos',
      'Material reutilizable en redes'
    ],
    process: [
      'Leemos preguntas frecuentes y reseñas para preparar la demostración.',
      'Filmamos el producto real y editamos una pieza por artículo.',
      'Revisamos los requisitos de Clips y entregamos los archivos identificados por código.'
    ],
    faq: [
      [
        '¿Es lo mismo que optimizar una publicación?',
        'La optimización trabaja sobre tus textos y fotos. Este pack incluye producción audiovisual del producto.'
      ],
      [
        '¿Pueden usar material de mi marca?',
        'Sí, si tenés permiso de uso y muestra con precisión el modelo publicado.'
      ]
    ]
  },
  'seo-buscadores-ia': {
    keyword: 'SEO para Google y buscadores con inteligencia artificial',
    intro: 'Si tu ficha muestra un precio y la tienda otro, el comprador duda. Revisamos que cada canal describa la misma oferta.',
    audience: 'Para comercios con catálogo y empresas que reciben consultas por productos, servicios o zonas de cobertura.',
    benefits: [
      'Información comercial coherente',
      'Páginas accesibles para buscadores',
      'Consultas orgánicas medibles'
    ],
    process: [
      'Relevamos búsquedas reales, páginas indexadas y datos faltantes.',
      'Corregimos información de productos y servicios en las páginas elegidas.',
      'Controlamos la indexación, los clics y las consultas que se pueden identificar.'
    ],
    faq: [
      [
        '¿Me pueden asegurar que aparezca en ChatGPT?',
        'No. La selección de fuentes depende de cada sistema. Trabajamos sobre contenido propio, verificable y accesible.'
      ],
      [
        '¿Cómo se evalúa el trabajo?',
        'Comparamos consultas, impresiones y clics con el punto de partida e indicamos dónde faltan datos.'
      ]
    ]
  },
  'cotizadores-interactivos': {
    keyword: 'Desarrollo de cotizadores y simuladores web',
    intro: 'En un plan canje, el cliente elige modelo, capacidad y estado del equipo. El vendedor recibe la ficha y confirma el valor tras la inspección.',
    audience: 'También sirve para presupuestar obras, armar un evento o configurar un mueble a medida.',
    benefits: [
      'Preguntas adaptadas al producto',
      'Estimaciones con condiciones claras',
      'Consultas listas para revisar'
    ],
    process: [
      'Probamos tu fórmula con presupuestos reales y casos límite.',
      'Diseñamos el recorrido para celular y acordamos qué datos solicitar.',
      'Validamos resultados con el responsable comercial y publicamos.'
    ],
    faq: [
      [
        '¿Tengo que mostrar el precio exacto?',
        'Podés indicar un rango, una estimación o enviar los datos para revisión del vendedor.'
      ],
      [
        '¿Se puede integrar a mi web actual?',
        'Revisamos la plataforma antes de cotizar y definimos si conviene incrustarlo o alojarlo en una página propia.'
      ]
    ]
  },
  'reputacion-comercial': {
    keyword: 'Reputación digital y confianza para ventas a distancia',
    intro: 'Cuando alguien compra desde otra provincia, necesita verificar a quién le paga y cómo va a recibir el pedido. Le damos esa información en un enlace.',
    audience: 'Para comercios que venden a distancia y reciben preguntas sobre identidad, pagos, cambios o envíos.',
    benefits: [
      'Datos del comercio verificables',
      'Proceso de despacho documentado',
      'Respuestas coherentes ante reclamos'
    ],
    process: [
      'Identificamos dónde surgen dudas y señalamos problemas operativos.',
      'Validamos las condiciones con el negocio y editamos el recorrido de compra.',
      'Entregamos la página, preparamos respuestas y revisamos reseñas reales.'
    ],
    faq: [
      [
        '¿Pueden conseguir reseñas positivas?',
        'Ayudamos a pedir opiniones honestas a compradores reales. No compramos ni inventamos comentarios.'
      ],
      [
        '¿La página certifica que una compra es segura?',
        'No es una certificación. Presenta datos, políticas y procesos que el comprador puede verificar.'
      ]
    ]
  },
  'marketing-industrial': {
    keyword: 'Departamento externo de marketing para pymes industriales',
    intro: 'Una instalación terminada puede convertirse en una ficha para compras, una demostración para mantenimiento y una presentación para gerencia.',
    audience: 'Para fabricantes, integradores y distribuidores que venden soluciones técnicas a otras empresas.',
    benefits: [
      'Argumentos adaptados a cada decisor',
      'Casos reales para acompañar presupuestos',
      'Seguimiento de reuniones y pedidos de cotización'
    ],
    process: [
      'Entrevistamos a ventas y al responsable técnico para elegir una aplicación.',
      'Documentamos el problema, la solución y los resultados comprobables.',
      'Preparamos la campaña y revisamos qué oportunidades avanzaron.'
    ],
    faq: [
      [
        '¿Podemos mantener la confidencialidad de una obra?',
        'Sí. Acordamos qué información se puede mostrar y pedimos aprobación antes de publicar.'
      ],
      [
        '¿Cómo se mide si la venta lleva meses?',
        'Seguimos las etapas intermedias, desde una consulta calificada hasta una reunión, muestra o pedido de presupuesto.'
      ]
    ]
  },
  "asesoramiento-digital": {
    keyword: 'Asesoramiento digital para emprendedores en Argentina',
    intro: 'Asesoramiento para redes sociales, sitios web y emprendimientos digitales. Revisamos tu caso y definimos juntos qué priorizar.',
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
      ['¿Cuánto cuesta el asesoramiento?', 'El valor es fijo por consulta.'],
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
