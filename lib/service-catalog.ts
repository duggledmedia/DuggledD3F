export type ServiceProduct = {
  id: string;
  label: string;
  category: string;
  title: [string, string];
  description: string;
  price: number;
  unit: string;
  deadline: string;
  image: string;
  imageAlt: string;
  includes: string[];
  exclusions: string;
  setup?: string;
  setupFrom?: boolean;
  photo?: boolean;
  consultation?: boolean;
};

const servicePriceFormatter = new Intl.NumberFormat('es-AR', { useGrouping: 'always', maximumFractionDigits: 2 });
export const formatServicePrice = (amount: number) => servicePriceFormatter.format(amount);

export const projectServices: ServiceProduct[] = [
  {
    id: 'landing-qr', label: 'Landing + QR', category: 'PRESENCIA DIGITAL',
    title: ['Una buena impresión.', 'A un escaneo.'],
    description: 'Una landing que presenta tu propuesta y recibe consultas, conectada con tarjetas QR para que cada contacto encuentre tu negocio.',
    price: 390, unit: 'por proyecto', deadline: '5–7 días hábiles',
    image: '/services/landing-qr.webp', imageAlt: 'Diseño conceptual de una landing de Duggled junto a tarjetas QR.',
    includes: ['Landing responsive de hasta 6 secciones, con formulario o WhatsApp y SEO básico.', 'Diseño de tarjeta frente y dorso con QR. Archivos para imprenta y versión digital.', 'Adaptación de textos y dos rondas de ajustes.'],
    exclusions: 'Impresión, dominio, hosting y producción de fotos o videos se cotizan aparte.',
  },
  {
    id: 'menu-qr', label: 'Menú online + QR', category: 'GASTRONOMÍA',
    title: ['Tu carta, siempre', 'sobre la mesa.'],
    description: 'Un menú fácil de consultar desde el celular. Tus platos, fotos y precios, disponibles con un escaneo y listos para actualizar.',
    price: 290, unit: 'por proyecto', deadline: '5–7 días hábiles',
    image: '/services/menu-qr.webp', imageAlt: 'Concepto de menú gastronómico en un celular y un soporte QR para mesa.',
    includes: ['Menú responsive para una sucursal, con hasta 50 productos.', 'Edición de productos y precios, guía de uso y contacto por WhatsApp.', 'QR y diseño de soporte para mesa o mostrador.'],
    exclusions: 'Impresión, fotos, dominio y hosting aparte. No incluye cobro online, gestión de mesas ni comandas.',
  },
  {
    id: 'web-agenda', label: 'Web + agenda', category: 'TURNOS ONLINE',
    title: ['Menos ida y vuelta.', 'Más tiempo para vos.'],
    description: 'Presentá tus servicios y dejá que tus clientes elijan un horario disponible. La reserva y la confirmación llegan sin coordinar cada turno por mensaje.',
    price: 690, unit: 'por proyecto', deadline: '10–15 días hábiles',
    image: '/services/web-agenda.webp', imageAlt: 'Concepto de sitio con calendario de reservas y confirmación en el celular.',
    includes: ['Web de hasta 5 secciones y agenda para un profesional.', 'Disponibilidad, duración de turnos y confirmación por email.', 'Configuración, pruebas y capacitación breve.'],
    exclusions: 'Dominio, hosting y suscripción de agenda aparte. Múltiples profesionales, señas y recordatorios por WhatsApp se cotizan como ampliaciones.',
  },
  {
    id: 'web-corporativa', label: 'Web corporativa', category: 'EMPRESAS',
    title: ['Tu empresa.', 'En su mejor versión.'],
    description: 'Una presencia profesional que explica quién sos, qué hacés y por qué elegirte. Diseño con identidad, información clara y un camino directo al contacto.',
    price: 890, unit: 'por proyecto', deadline: '10–15 días hábiles',
    image: '/services/web-corporativa.webp', imageAlt: 'Diseño conceptual de un sitio corporativo adaptado a computadora y celular.',
    includes: ['Hasta 5 páginas con diseño responsive y animaciones.', 'Adaptación de contenidos, SEO básico y medición inicial.', 'Formulario, WhatsApp, dos rondas de ajustes y puesta online.'],
    exclusions: 'Identidad de marca, dominio, hosting, idiomas y funcionalidades a medida se cotizan aparte.',
  },
  {
    id: 'tienda-online', label: 'Tienda online', category: 'ECOMMERCE',
    title: ['De mirar tu catálogo', 'a hacer un pedido.'],
    description: 'Tu tienda con una experiencia de compra cuidada. Productos, medios de pago y opciones de envío conectados en un mismo lugar.',
    price: 1190, unit: 'por proyecto', deadline: '15–20 días hábiles',
    image: '/services/tienda-online.webp', imageAlt: 'Concepto de tienda de productos con carrito móvil y caja de envío.',
    includes: ['Configuración y diseño en una plataforma ecommerce existente.', 'Carga inicial de hasta 30 productos con material provisto.', 'Pagos, envíos compatibles, prueba de compra y capacitación.'],
    exclusions: 'Abono de plataforma, dominio, comisiones, fotos y carga adicional aparte. No incluye una plataforma propia ni integraciones con ERP o marketplaces.',
  },
  {
    id: 'mercado-libre', label: 'Mercado Libre', category: 'OPTIMIZACIÓN DE PUBLICACIONES',
    title: ['Mejor presentados.', 'Más fáciles de elegir.'],
    description: 'Revisamos tus publicaciones de Mercado Libre para que la información de tus productos sea más clara, completa y útil al comprar.',
    price: 190, unit: 'pack de hasta 10 publicaciones', deadline: '3–5 días hábiles',
    image: '/services/mercado-libre.webp', imageAlt: 'Concepto de optimización de una publicación y de la fotografía de un producto.',
    includes: ['Diagnóstico de hasta 10 publicaciones, títulos, atributos y descripciones.', 'Mejora básica de una foto provista por publicación.', 'Textos e imágenes listos para cargar, checklist y una ronda de ajustes.'],
    exclusions: 'Servicio de optimización, no una app por suscripción. No incluye fotografía, gestión de cuenta ni pauta. No garantiza posicionamiento ni ventas.',
  },
  {
    id: 'meta-ads', label: 'Meta Ads', category: 'FACEBOOK + INSTAGRAM',
    title: ['Tu marca,', 'en la conversación.'],
    description: 'Planificamos, configuramos y optimizamos tus campañas en Facebook e Instagram según tus objetivos y el presupuesto disponible.',
    price: 300, unit: 'por mes', deadline: '3–5 días hábiles', setup: '150',
    image: '/services/meta-ads.webp', imageAlt: 'Concepto de anuncio en redes sociales y panel de gestión de campañas.',
    includes: ['Una cuenta publicitaria y hasta 3 campañas activas.', 'Públicos, presupuesto, textos y uso de piezas provistas.', 'Medición básica, revisión semanal e informe mensual.'],
    exclusions: 'Inversión en anuncios, piezas nuevas, videos y respuesta a consultas aparte. La activación depende de los accesos y la revisión de Meta.',
  },
  {
    id: 'google-ads', label: 'Google Ads', category: 'CAMPAÑAS DE BÚSQUEDA',
    title: ['Cuando te buscan,', 'hacete encontrar.'],
    description: 'Conectamos tu negocio con personas que están buscando lo que ofrecés. Campañas de búsqueda con seguimiento y ajustes periódicos.',
    price: 350, unit: 'por mes', deadline: '5–7 días hábiles', setup: '180',
    image: '/services/google-ads.webp', imageAlt: 'Concepto de anuncio de búsqueda con una lupa naranja.',
    includes: ['Una cuenta y hasta 3 campañas de búsqueda.', 'Palabras clave, términos negativos, anuncios y conversiones básicas.', 'Revisión semanal de consultas, pujas y presupuesto; informe mensual.'],
    exclusions: 'Inversión publicitaria y landing page aparte. Shopping, YouTube, Display y feeds se cotizan según alcance. Activación sujeta a revisión de Google.',
  },
  {
    id: 'direccion-creativa',
    label: 'Dirección creativa publicitaria',
    category: 'ESTRATEGIA + META ADS',
    title: [
      '¿Qué anuncio',
      'trae compradores?'
    ],
    description: 'Probamos distintas formas de contar la misma oferta. Con los resultados de cada semana elegimos qué anuncio sostener, ajustar o dejar de pagar.',
    price: 500,
    unit: 'por mes',
    deadline: 'A coordinar',
    image: '/services/direccion-creativa.webp',
    imageAlt: 'Claqueta y fotografías de producto para una campaña.',
    includes: [
      'Revisión de competidores, oferta y públicos de una cuenta de Meta Ads.',
      'Guiones y edición de 8 a 12 variantes mensuales con material disponible.',
      'Gestión de pauta, revisión semanal e informe de consultas y ventas registradas.'
    ],
    exclusions: 'Inversión publicitaria, rodaje y contratación de talentos aparte. La medición de ventas requiere registros del negocio.',
    photo: true
  },
  {
    id: 'produccion-de-contenido',
    label: 'Producción y edición de video',
    category: 'CONTENIDO EN TU LOCAL',
    title: [
      'Un día de rodaje.',
      'Un mes de contenido.'
    ],
    description: 'Vamos a tu negocio, dirigimos las tomas y editamos reels, historias y fotos para que tengas qué publicar durante todo el mes.',
    price: 400,
    unit: 'por mes',
    deadline: 'A coordinar',
    image: '/services/produccion-de-contenido.webp',
    imageAlt: 'Cámara de video e iluminación para un rodaje.',
    includes: [
      'Una jornada mensual de hasta 4 horas en una locación de CABA, con guiones y dirección.',
      '8 reels editados con subtítulos, 12 historias y 20 fotos de producto o del local.',
      'Calendario de publicación, entrega de archivos y una ronda de ajustes.'
    ],
    exclusions: 'Traslados fuera de CABA, modelos, alquileres, publicación y atención de mensajes se cotizan aparte.',
    photo: true
  },
  {
    id: 'ventas-whatsapp',
    label: 'Ventas por WhatsApp',
    category: 'SEGUIMIENTO COMERCIAL',
    title: [
      'Pasaste el precio.',
      '¿Y después?'
    ],
    description: 'Organizamos las consultas para que cada presupuesto tenga responsable, fecha de seguimiento y un próximo paso.',
    price: 150,
    unit: 'por mes',
    deadline: 'A coordinar',
    setup: '600',
    setupFrom: true,
    image: '/services/ventas-whatsapp.webp',
    imageAlt: 'Teléfono con burbujas de conversación.',
    includes: [
      'Configuración de etapas, etiquetas y responsables para un equipo comercial.',
      'Plantillas de respuesta, recordatorios y derivación de consultas a una persona.',
      'Capacitación inicial y revisión mensual de presupuestos pendientes y cierres.'
    ],
    exclusions: 'Licencias, mensajes pagos, integraciones a medida y atención diaria aparte. Los contactos comerciales requieren autorización.',
    photo: true
  },
  {
    id: 'rentabilidad-publicitaria',
    label: 'Rentabilidad publicitaria',
    category: 'ANÁLISIS DE CAMPAÑAS',
    title: [
      'Llegan mensajes.',
      '¿Queda margen?'
    ],
    description: 'Cruzamos inversión, ventas registradas y costos para estimar cuánto deja cada campaña después de pagar la publicidad.',
    price: 350,
    unit: 'por mes',
    deadline: 'A coordinar',
    image: '/services/rentabilidad-publicitaria.webp',
    imageAlt: 'Panel con gráficos de inversión y calculadora.',
    includes: [
      'Auditoría de una cuenta y revisión del registro de ventas y costos.',
      'Tablero por campaña o producto con costo por venta y margen estimado.',
      'Reunión mensual para decidir dónde mantener, probar o reducir presupuesto.'
    ],
    exclusions: 'Requiere registros del cliente. Integraciones avanzadas y gestión de campañas aparte. La atribución puede ser parcial.',
    photo: true
  },
  {
    id: 'catalogos-inteligentes',
    label: 'Catálogos inteligentes',
    category: 'PRECIOS + STOCK',
    title: [
      'Actualizá una vez.',
      'Vendé con el precio al día.'
    ],
    description: 'Conectamos la lista de precios con tu catálogo para que un cambio de costo o de stock no te obligue a rehacer cada ficha.',
    price: 120,
    unit: 'por mes',
    deadline: 'A coordinar',
    setup: '700',
    setupFrom: true,
    image: '/services/catalogos-inteligentes.webp',
    imageAlt: 'Catálogo de zapatillas junto a una planilla digital.',
    includes: [
      'Organización de una planilla maestra con códigos, fotos, precios y stock.',
      'Sincronización con un catálogo web compatible y control de errores.',
      'Capacitación y revisión mensual de la sincronización.'
    ],
    exclusions: 'PDF, placas para redes, otros canales, licencias, hosting y conexiones con sistemas de gestión se cotizan según alcance.',
    photo: true
  },
  {
    id: 'clips-mercado-libre',
    label: 'Videos para Mercado Libre',
    category: 'DEMOSTRACIONES DE PRODUCTO',
    title: [
      'Que se vea',
      'cómo funciona.'
    ],
    description: 'Mostrá el tamaño, el uso y los detalles que una foto deja afuera. Producimos clips verticales para acompañar tus publicaciones.',
    price: 350,
    unit: 'por pack de hasta 10 productos',
    deadline: 'A coordinar',
    image: '/services/clips-mercado-libre.webp',
    imageAlt: 'Auriculares y cámara de celular para una demostración.',
    includes: [
      'Guion y demostración simple de hasta 10 productos en una sesión.',
      'Un clip vertical editado por producto y una foto de detalle.',
      'Revisión de títulos y atributos, archivos para cargar y adaptación para redes.'
    ],
    exclusions: 'El cliente provee los productos. Envíos, modelos, locaciones especiales, gestión de cuenta y pauta aparte. Mercado Libre decide la aprobación.',
    photo: true
  },
  {
    id: 'seo-buscadores-ia',
    label: 'SEO y buscadores con IA',
    category: 'VISIBILIDAD ORGÁNICA',
    title: [
      'Que te encuentren.',
      'Que te entiendan.'
    ],
    description: 'Ordenamos tu web, fichas y perfiles para que buscadores y asistentes puedan interpretar qué vendés, dónde y en qué condiciones.',
    price: 200,
    unit: 'por mes',
    deadline: 'A coordinar',
    setup: '450',
    setupFrom: true,
    image: '/services/seo-buscadores-ia.webp',
    imageAlt: 'Lupa naranja sobre una búsqueda digital.',
    includes: [
      'Auditoría técnica de un sitio y revisión de datos comerciales.',
      'Mejoras en páginas prioritarias y datos estructurados según el contenido visible.',
      'Revisión de Perfil de Empresa o Merchant Center si corresponde y seguimiento mensual.'
    ],
    exclusions: 'Desarrollo integral, pauta y redacción masiva aparte. No garantizamos posiciones, menciones ni recomendaciones de asistentes.',
    photo: true
  },
  {
    id: 'cotizadores-interactivos',
    label: 'Cotizadores interactivos',
    category: 'DESARROLLO A MEDIDA',
    title: [
      'De la pregunta',
      'al presupuesto.'
    ],
    description: 'Creamos una calculadora o un configurador web para que tu cliente explore opciones y te envíe los datos que necesitás para cotizar.',
    price: 800,
    unit: 'por proyecto',
    deadline: 'A coordinar',
    image: '/services/cotizadores-interactivos.webp',
    imageAlt: 'Calculadora, celular y muestras de materiales.',
    includes: [
      'Un cotizador responsive con reglas acordadas y validación de campos.',
      'Resultado orientativo y envío de la consulta por WhatsApp o formulario.',
      'Pruebas de escenarios, guía de uso y entrega del desarrollo.'
    ],
    exclusions: 'Hosting, mantenimiento, integraciones con sistemas externos y modelos de cálculo complejos se cotizan aparte.',
    photo: true
  },
  {
    id: 'reputacion-comercial',
    label: 'Confianza y reputación',
    category: 'EXPERIENCIA DE COMPRA',
    title: [
      'Antes de pagar,',
      'quieren conocerte.'
    ],
    description: 'Mostrá quién atiende, cómo despachás y qué pasa si hay un problema. Producimos contenido que tu equipo puede compartir antes de cerrar una venta.',
    price: 150,
    unit: 'por mes',
    deadline: 'A coordinar',
    setup: '500',
    setupFrom: true,
    image: '/services/reputacion-comercial.webp',
    imageAlt: 'Escudo con marca de verificación junto a un paquete.',
    includes: [
      'Revisión del proceso de compra y de las dudas que recibe el equipo.',
      'Video de presentación y demostración del despacho con material del negocio.',
      'Página de preguntas y garantías, guía de reseñas y revisión mensual de comentarios.'
    ],
    exclusions: 'Rodaje presencial, asesoramiento legal y cambios en medios de cobro aparte. Trabajamos con evidencia y testimonios autorizados.',
    photo: true
  },
  {
    id: 'marketing-industrial',
    label: 'Marketing para pymes industriales',
    category: 'DIRECCIÓN EXTERNA',
    title: [
      'Tu equipo fabrica.',
      'Nosotros lo mostramos.'
    ],
    description: 'Convertimos proyectos técnicos en videos, fichas y campañas para que tus vendedores lleguen a compradores de otras empresas.',
    price: 900,
    unit: 'por mes',
    deadline: 'A coordinar',
    image: '/services/marketing-industrial.webp',
    imageAlt: 'Brazo robótico industrial sobre una mesa de trabajo.',
    includes: [
      'Plan comercial mensual para una línea de negocio y selección de empresas objetivo.',
      'Un caso técnico, edición de dos videos y cuatro publicaciones de LinkedIn con material provisto.',
      'Preparación de una campaña de captación y revisión mensual de oportunidades con ventas.'
    ],
    exclusions: 'Pauta, bases pagas, rodaje en planta, gestión diaria de contactos, ferias y desarrollo web aparte. El equipo técnico valida las especificaciones.',
    photo: true
  },
];


export const advisory: ServiceProduct = {
  id: 'asesoramiento-digital', label: 'Asesoramiento digital', category: 'CONSULTA PERSONALIZADA',
  title: ['¿Por dónde', 'empiezo?'],
  description: '¿Te conviene mejorar tu web, cambiar lo que publicás en redes o probar tu idea antes de invertir? Revisamos tu caso y definimos qué hacer primero.',
  price: 55, unit: 'por consulta', deadline: 'A coordinar', consultation: true,
  image: '/services/asesoramiento-digital-7f17ade0.webp',
  imageAlt: 'Asesoramiento digital de Duggled para redes sociales, sitios web y emprendimientos digitales. Un nudo naranja se transforma en una flecha.',
  includes: [
    'Revisión de tu idea, tus redes sociales o tu sitio web según lo que necesites resolver.',
    'Respuestas a tus dudas y recomendaciones para tu negocio.',
    'Próximos pasos ordenados según tus objetivos y recursos.',
  ],
  exclusions: 'El diseño, el desarrollo web y la gestión de redes o campañas se cotizan aparte.',
};

export const advisoryOffer = `Videollamada de 45 minutos + una guía con próximos pasos para tu negocio. Si después contratás un servicio de Duggled, te descontamos los USD ${formatServicePrice(advisory.price)} del total.`;

export const serviceCatalog: ServiceProduct[] = [...projectServices, advisory];
