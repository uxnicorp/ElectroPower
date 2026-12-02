export const VARIANTES = [
  {
    slug: 'electricista-24-horas',
    h1: 'Electricista 24 horas en Escobar y Zona Norte',
    badge: 'URGENCIAS 24 HS',
    title: 'Electricista 24 Horas en Escobar y Zona Norte | ElectroPower',
    description:
      'Electricista 24 horas en Escobar, Garín y Zona Norte. Urgencias eléctricas domiciliarias, comerciales e industriales de día y de noche. Presupuesto sin cargo.',
    keywords:
      'electricista 24 horas escobar, urgencias electricas zona norte, electricista de noche, electricista urgente escobar, electricista guardia garin, emergencias electricas pilar',
    intro:
      'Una pérdida de luz no avisa: pasa de madrugada, un domingo o en plena producción. En ElectroPower tenemos guardia eléctrica 24 hs todo el año para urgencias domiciliarias, comerciales e industriales en toda la zona norte de Buenos Aires.',
    bullets: [
      'Respuesta rápida de día y de noche',
      'Domicilios, comercios e industrias',
      'Primera evaluación por teléfono',
      'Traslado con materiales básicos',
    ],
    areas: [
      { slug: 'electricista-en-escobar', label: 'Escobar' },
      { slug: 'electricista-en-garin', label: 'Garín' },
      { slug: 'electricista-en-matheu', label: 'Matheu' },
      { slug: 'electricista-en-belen-de-escobar', label: 'Belén de Escobar' },
      { slug: 'electricista-en-maquinista-savio', label: 'Maquinista Savio' },
      { slug: 'electricista-en-ingeniero-maschwitz', label: 'Ingeniero Maschwitz' },
      { slug: 'electricista-en-pilar', label: 'Pilar y countries' },
      { slug: 'electricista-en-campana', label: 'Campana' },
      { slug: 'electricista-en-zarate', label: 'Zárate' },
      { slug: 'electricista-en-tigre', label: 'Tigre y Nordelta' },
      { slug: 'electricista-en-san-fernando', label: 'San Fernando' },
      { slug: 'electricista-en-san-isidro', label: 'San Isidro' },
      { slug: 'electricista-en-vicente-lopez', label: 'Vicente López' },
      { slug: 'electricista-zona-norte', label: 'Resto de la zona norte' },
    ],
    servicios: [
      {
        href: '/servicios/instalaciones-electricas',
        nombre: 'Reparaciones y urgencias',
        descripcion: 'Cortes, sobrecargas, tableros quemados y fallas puntuales.',
      },
      {
        href: '/servicios/media-tension',
        nombre: 'Guardia industrial',
        descripcion: 'Para plantas y comercios que no pueden detener la producción.',
      },
      {
        href: '/servicios/transformadores',
        nombre: 'Fallas en transformadores',
        descripcion: 'Diagnóstico y reemplazo de equipos fuera de servicio.',
      },
      {
        href: '/servicios/climatizacion',
        nombre: 'Equipos de frío',
        descripcion: 'Aires acondicionados y cámaras de refrigeración sin funcionar.',
      },
    ],
    faq: [
      {
        q: '¿Qué tipos de urgencias eléctricas atienden 24 horas?',
        a: 'Pérdidas de luz totales o parciales, cortocircuitos, tableros que se calientan, térmicas o disyuntores que saltan seguido, olor a quemado, y fallas que dejan sin energía a comercios o industrias.',
      },
      {
        q: '¿Cuánto tardan en llegar?',
        a: 'Depende de la distancia y de los trabajos previos en curso. Priorizamos la guardia según la gravedad y te confirmamos la hora estimada al hacer la consulta.',
      },
      {
        q: '¿Cobran un adicional por urgencias de noche o fin de semana?',
        a: 'Las urgencias fuera de horario pueden tener un adicional según el turno, siempre acordado antes de enviar la cuadrilla. La visita de diagnóstico se consulta sin costo previo.',
      },
      {
        q: '¿Atienden urgencias industriales y de media tensión?',
        a: 'Sí, respondemos fallas en plantas, tableros principales, media tensión y transformadores con equipo con experiencia, coordinando el corte con la distribuidora cuando hace falta.',
      },
      {
        q: '¿Qué debo hacer mientras espero?',
        a: 'Cortá la llave general si hay olor a quemado o humo, no toques equipos mojados ni tires agua, y mantenete alejado del tablero hasta que lleguemos.',
      },
    ],
    cta: '¿Necesitás un electricista urgente hoy?',
  },
];

export const getVariante = (slug) => VARIANTES.find((v) => v.slug === slug);
