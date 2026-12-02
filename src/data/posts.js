import { CONFIG } from '../config.js';

// NOTA INTERNA: no publicar casos, testimonios ni cifras de clientes sin autorización.
// Lo que queda marcado con "TODO" son datos operativos a confirmar con el cliente
// (precios, frecuencias, localidades); no se renderizan en el sitio.
export const POSTS = [
  {
    slug: 'grupos-electrogenos-electropower-grupo-galan',
    titulo: 'ElectroPower + Grupo Galán: Grupos Electrógenos de 7 a 500 kVA',
    subtitulo:
      'Experiencia combinada en energía, precisión y respaldo técnico para ofrecer soluciones eléctricas confiables y completas en toda la Argentina.',
    fecha: '2025-01-15',
    tipo: 'novedad',
    categoria: 'Alianzas',
    destacado: true,
    extracto:
      'ElectroPower y Grupo Galán unen su experiencia para la venta, instalación y servicio integral de grupos electrógenos domiciliarios e industriales, de 7 kVA a 500 kVA.',
    seoTitle:
      'Grupos Electrógenos 7 a 500 kVA | ElectroPower + Grupo Galán',
    seoDescription:
      'ElectroPower y Grupo Galán unen fuerzas para vender, instalar y mantener grupos electrógenos domiciliarios e industriales de 7 a 500 kVA en Argentina.',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'ElectroPower y Grupo Galán unen su experiencia y capacidades para potenciar la comercialización, instalación y servicio integral de grupos electrógenos domiciliarios e industriales, abarcando un rango de potencias desde 7 kVA hasta 500 kVA.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Esta alianza estratégica surge con el objetivo de ofrecer un servicio más amplio, eficiente y profesional, integrando la trayectoria de Grupo Galán en el mercado domiciliario e industrial con la sólida estructura técnica y operativa de ElectroPower.',
      },
      {
        tipo: 'listado',
        titulo: 'Juntos brindamos soluciones integrales en:',
        items: [
          'Venta y alquiler de grupos electrógenos',
          'Instalación y puesta en marcha',
          'Servicio postventa y mantenimiento preventivo/correctivo',
          'Reparación integral de equipos',
          'Asesoramiento técnico personalizado',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'La unión de ambas empresas representa un paso firme hacia la consolidación de un servicio energético confiable, con cobertura integral y atención adaptada a cada necesidad, con calidad, compromiso y respaldo técnico en cada proyecto.',
      },
      {
        tipo: 'enlace',
        // TODO: Consultar si la URL externa de partner debe manejarse por variable de entorno
        url: 'https://grupogalan.com.ar/',
        texto: 'Conocé más sobre Grupo Galán',
      },
    ],
    tarjetas: {
      titulo: 'Modelos destacados de Grupo Galán',
      cards: [
        {
          title: 'Honda 7 Kva',
          description: 'Grupo Electrógeno',
          items: [
            'Tipo de Motor: Honda GX390 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 389 cm3',
            'Potencia Neta: 11,7 HP (8,7 Kw) a 3600 rpm',
            'Encendido: Transistorizado',
            'Arranque: Eléctrico',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 220 V',
            'Potencia Máxima C.A.: 7 kVA',
            'Potencia Nominal C.A.: 6 kVA',
            'Salida de C.C.: Si',
            'Chapa: Galvanizada',
            'Paneles: Insonorizados e ignífugos',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 1050 mm, 660 mm, 765 mm, 190 Kg',
            'Lógica de control y medición: DKG 207 / Opcional Deepsea 4520 o similar',
            'Cargador de batería tipo flote: 4A 12V',
            'Contactores: 26 Amper',
            'Regulación de voltaje: Compound',
            'Indicación: Voltímetro - Amperímetro - Frecuencímetro - Cuenta hs Digital',
            'Protección C.A.: Termomagnética',
            'Consumo de combustible (gas natural): 3.3 metros/hora (caudal máximo)',
            'Calorías aproximadas: 29 kCal',
            'Sistema de alimentación: Regulador de presión proporcional cero por demanda',
            'Sistema de seguridad: Solenoide de corte - Jefferson Mod. 1335 c/ bob. de continua',
            'Capacidad de aceite: 1,9 Lts.',
            'Alerta de aceite: Si',
          ],
          badge: 'Monofásico',
        },
        {
          title: 'Honda 10 Kva',
          description: 'Grupo Electrógeno',
          items: [
            'Tipo de Motor: GX630 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 614 cm3',
            'Potencia Neta: 21 HP (15,5 Kw) a 3600 rpm',
            'Encendido: Transistorizado',
            'Arranque: Eléctrico',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 220 V',
            'Potencia Máxima C.A.: 10 KVA',
            'Potencia Nominal C.A.: 8 KVA',
            'Salida de C.C.: No',
            'Chapa: Galvanizada',
            'Paneles: Insonorizados e ignífugos',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 600 mm, 800 mm, 850 mm, 120 Kg',
            'Lógica de control y medición: DKG 207 / Opcional Deepsea 4520',
            'Cargador de batería tipo flote: 10A 12V',
            'Contactores: 26 Ampere',
            'Regulación de voltaje: Compound',
            'Indicación: Voltímetro - Amperímetro - Frecuencímetro',
            'Protección C.A.: Termomagnética',
            'Capacidad de combustible: 22 lts.',
            'Consumo Específico de Combustible: 5,5 lts. /hs.',
            'Capacidad de aceite: 1,8 lts.',
            'Eco Throttle: No',
            'Indicador Nivel de Combustible: No',
            'Alerta de aceite: Si',
            'Salida C.C.: No',
            'Regulador de voltaje: Compound',
            'Protección C.A.: Fusible de reposición manual',
          ],
          badge: 'Monofásico',
        },
        {
          title: 'Honda 13 Kva',
          description:
            'Grupo Electrógeno - Cabinado, a gas con tablero de transferencia automático',
          items: [
            'Tipo de Motor: GX690 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 688 cm3',
            'Potencia Neta: 22,1 HP (16,5 Kw) a 3600 rpm',
            'Encendido: CDI',
            'Arranque: Eléctrico',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 220 V',
            'Potencia Máxima C.A.: 13 KVA',
            'Potencia Nominal C.A.: 10,4 KVA',
            'Capacidad de aceite: 1,8 lts.',
            'Chapa: Galvanizada',
            'Para intemperie: Si',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 1200 mm, 660 mm, 810 mm, 215 Kg',
            'Lógica de control y medición: DKG 207 / Opcional Deepsea 4520 o similar',
            'Cargador de batería tipo flote: 4A 12V',
            'Contactores: 26 Ampere',
            'Regulación de voltaje: Compound',
            'Indicaciones: Voltaje de línea, voltaje de grupo y frecuentímetro',
            'Protección C.A.: Termomagnética',
            'Consumo de gas: 5.78 metros/hora (caudal máximo)',
            'Alerta de Aceite: Si',
            'Sistema de alimentación: Regulador de presión proporcional cero por demanda',
            'Sistema de seguridad: Solenoide de corte – Jefferson Mod. 1335 c/ bob. de continua',
            'Protección C.A.: Fusible térmico de reposición manual',
          ],
          badge: 'Monofásico',
        },
        {
          title: 'Honda 14 Kva',
          description:
            'Grupo Electrógeno - Cabinado, a gas con tablero de transferencia automático',
          items: [
            'Tipo de Motor: GX690 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 688 cm3',
            'Potencia Neta: 22,1 HP (16,5 Kw) a 3600 rpm',
            'Encendido: CDI',
            'Arranque: Eléctrico',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 380/ 220 V',
            'Potencia Máxima C.A.: 14 KVA',
            'Potencia Nominal C.A.: 11.5 KVA',
            'Chapa: Galvanizada',
            'Para intemperie: Insonorizados e ignífugos',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 1200 mm, 660 mm, 810 mm, 215 Kg',
            'Lógica de control y medición: DKG 207 / Opcional Deepsea 4520',
            'Cargador de batería tipo flote: 4A 12V',
            'Contactores: 26 Ampere',
            'Regulación de voltaje: Compound',
            'Indicación: Voltaje de línea, voltaje de grupo y frecuentímetro',
            'Protección C.A.: Termomagnética',
            'Consumo de combustible (gas natural): 5.78 metros/hora (caudal máximo)',
            'Alerta de Aceite: Si',
            'Salida C.C.: Regulador de presión proporcional "cero" por demanda',
            'Capacidad de aceite: 1,8 lts',
            'Protección C.A.: Si',
          ],
          badge: 'Trifásico',
        },
        {
          title: 'Honda 16 Kva',
          description:
            'Grupo Electrógeno - Cabinado, a gas con tablero de transferencia automático',
          items: [
            'Tipo de Motor: GX800 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 788 cm3',
            'Potencia Neta: 26 HP',
            'Encendido: CDI',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 380/ 220 V',
            'Potencia Máxima C.A.: 16 KVA',
            'Potencia Nominal C.A.: 13.5 KVA',
            'Chapa: Galvanizada',
            'Para intemperie: Insonorizados e ignífugos',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 1200 mm, 660 mm, 810 mm, 215 Kg',
            'Lógica de control y medición: DKG 207',
            'Cargador de batería tipo flote: 4A 12V',
            'Contactores: 26 Ampere',
            'Regulación de voltaje: Compound',
            'Indicación: Voltaje de línea, voltaje de grupo y frecuentímetro',
            'Protección C.A.: Termomagnética',
            'Consumo de combustible (gas natural): 5.78 metros/hora (caudal máximo)',
            'Alerta de Aceite: Si',
            'Seguridad Gas: Regulador de presión proporcional "cero" por demanda',
            'Incluye: Solenoide de corte – Jefferson Mod. 1335 c/ bob. de continua',
            'Capacidad de aceite: 1,8 lts',
            'Aviso de servicio y cuentas horas: Si',
          ],
          badge: 'Trifásico',
        },
        {
          title: 'Honda 16 Kva',
          description:
            'Grupo Electrógeno - Cabinado, a gas con tablero de transferencia automático',
          items: [
            'Tipo de Motor: GX800 - OHV 4 Tiempos - Refrigerado por aire',
            'Cilindrada: 788 cm3',
            'Potencia Neta: 26 HP',
            'Encendido: CDI',
            'Frecuencia C.A.: 50 Hz.',
            'Voltaje C.A.: 380/ 220 V',
            'Potencia Máxima C.A.: 16 KVA',
            'Potencia Nominal C.A.: 13.5 KVA',
            'Chapa: Galvanizada',
            'Para intemperie: Insonorizados e ignífugos',
            'Pintura: Polvo horneado',
            'Ancho, Largo, Alto, Peso: 1200 mm, 660 mm, 810 mm, 215 Kg',
            'Lógica de control y medición: DKG 207',
            'Cargador de batería tipo flote: 4A 12V',
            'Contactores: 26 Ampere',
            'Regulación de voltaje: Compound',
            'Indicación: Voltaje de línea, voltaje de grupo y frecuencímetro',
            'Protección C.A.: Termomagnética',
            'Consumo de combustible (gas natural): 5.78 metros/hora (caudal máximo)',
            'Alerta de Aceite: Si',
            'Seguridad Gas: Regulador de presión proporcional "cero" por demanda',
            'Incluye: Solenoide de corte – Jefferson Mod. 1335 c/ bob. de continua',
            'Capacidad de aceite: 1,8 lts',
            'Aviso de servicio y cuentas horas: Si',
          ],
          badge: 'Monofásico',
        },
      ],
    },
    banners: [
      {
        src: '/grupogalan/electrogeno1.webp',
        alt: 'Grupo Electrógeno Grupo Galán',
        width: '675',
        height: '1200',
      },
      {
        src: '/grupogalan/electrogeno2.webp',
        alt: 'Grupo Electrógeno Grupo Galán de alta potencia',
        width: '758',
        height: '1200',
      },
    ],
  },
  {
    slug: 'norma-aea-90364-instalaciones-industriales',
    titulo: 'Norma AEA 90364: qué exige una instalación eléctrica industrial',
    subtitulo:
      'La AEA 90364 define cómo debe ejecutarse una instalación eléctrica segura en Argentina. Estos son los puntos que efectivamente se controlan cuando se audita una planta.',
    fecha: '2026-09-04',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Qué exige la Norma AEA 90364 en una instalación eléctrica industrial: protecciones, puesta a tierra, dimensionamiento de conductores y documentación. La base de toda habilitación.',
    seoTitle: 'Norma AEA 90364: Qué Exige una Instalación Industrial',
    seoDescription:
      'Qué exige la Norma AEA 90364 en una instalación industrial: protecciones, puesta a tierra, conductores y documentación. ElectroPower, zona norte.',
    keywords:
      'norma aea 90364, reglamentacion electrica argentina, instalacion electrica industrial, puesta a tierra industrial, verificacion instalacion electrica',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'La AEA 90364 no es una recomendación: es la reglamentación que establece cómo deben ejecutarse las instalaciones eléctricas en Argentina para que sean seguras, verificables y habilitables. En una planta industrial el nivel de exigencia sube, porque también suben las potencias, las corrientes de cortocircuito y las consecuencias de una falla.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'El problema más común que encontramos en una auditoría no es la falta de materiales de marca, sino la falta de criterio de diseño: conductores elegidos por lo que había, protecciones que no coordinan entre sí y tableros intervenidos sin esquema ni registro.',
      },
      {
        tipo: 'listado',
        titulo: 'Los 6 puntos que más se observan en una inspección:',
        items: [
          'Coordinación de protecciones: que la protección de aguas abajo actúe antes que la de aguas arriba',
          'Puesta a tierra con medición registrada y continuidad verificada en todas las masas',
          'Dimensionamiento de conductores por corriente admisible y por caída de tensión',
          'Protección diferencial acorde al tipo de carga y a la corriente de fuga esperada',
          'Tableros rotulados, con circuitos identificados y esquema unifilar actualizado',
          'Documentación: planos conformes a obra, protocolos de medición y registro de verificaciones',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Adecuar una instalación vieja se hace por fases: relevamiento y mediciones, plan de correcciones priorizado por riesgo, ejecución por etapas y protocolo final. Así la planta no se detiene entera y cada etapa queda documentada para la habilitación y para el seguro.',
      },
      {
        tipo: 'parrafo',
        texto:
          'El cierre de una auditoría no es una lista de defectos: es un informe con hallazgos priorizados por riesgo, mediciones de respaldo y un plan de adecuación por etapas. Ese documento es el que permite discutir inversiones con gerencia y el que respalda la instalación ante una aseguradora.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre la AEA 90364',
        items: [
          {
            pregunta: '¿La AEA 90364 aplica a industrias y también a viviendas?',
            respuesta:
              'Aplica a todas las instalaciones eléctricas de baja tensión del país. La diferencia está en el nivel de exigencia y en la documentación: una planta debe poder demostrar con protocolos y planos lo que una casa resuelve con una instalación bien ejecutada.',
          },
          {
            pregunta: '¿Cada cuánto se debe verificar una instalación industrial?',
            respuesta:
              'Depende del tipo de planta y de su régimen de trabajo. Como referencia, un plan preventivo anual con termografía y medición de puesta a tierra cubre la mayoría de los casos; en procesos críticos o con turnos continuos conviene cada seis meses.',
          },
          {
            pregunta: '¿La habilitación exige un instalador habilitado?',
            respuesta:
              'Sí. Tanto la habilitación municipal como la conexión definitiva ante la distribuidora requieren un instalador habilitado y la documentación técnica del trabajo.',
          },
          {
            pregunta: '¿Qué pasa si mi planta no cumple la norma?',
            respuesta:
              'El riesgo no es solo una multa: una instalación fuera de norma puede dejar sin cobertura un siniestro, frenar una habilitación y, sobre todo, exponer a las personas. Lo correcto es un plan de adecuación por etapas priorizado por riesgo.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Ver nuestras soluciones eléctricas para industrias',
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Conocer el servicio de instalaciones eléctricas',
      },
    ],
    pendientes: [
      'Cantidad típica de observaciones por planta y tiempos de adecuación según sus registros',
      'Definir si publican el modelo de protocolo o planilla de medición que usan',
      'Aclarar si ofrecen la verificación anual como servicio abonado',
    ],
  },
  {
    slug: 'grupos-electrogenos-gas-que-elegir',
    titulo: 'Grupos electrógenos a gas: ¿cuál elegir para tu negocio o industria?',
    subtitulo:
      'La potencia no se elige a ojo. Carga real, arranque de los motores y costo por hora de operación definen cuál es el equipo correcto.',
    fecha: '2026-08-14',
    tipo: 'consejo',
    categoria: 'Energía',
    destacado: false,
    extracto:
      'Cómo elegir un grupo electrógeno a gas sin comprar de más ni quedarte corto: carga simultánea, arranque, transferencia automática y consumo por hora.',
    seoTitle: 'Grupos Electrógenos a Gas: Cómo Elegir la Potencia Correcta',
    seoDescription:
      'Guía para elegir un grupo electrógeno a gas: diferencia entre kVA y kW, carga real, arranque, transferencia automática y mantenimiento.',
    keywords:
      'grupo electrogeno a gas, elegir grupo electrogeno, grupo electrogeno para empresa, generador industrial a gas, tablero de transferencia automatica, kva y kw',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Elegir un grupo electrógeno por los kW es el camino más rápido a comprar mal. La cuenta real empieza por las cargas que vas a sostener, sigue por cómo arrancan (sobre todo los motores) y termina en cuánto te cuesta cada hora de operación.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Un grupo no se dimensiona sumando potencias nominales, sino con la carga simultánea y la corriente de arranque. Un motor puede pedir de 3 a 7 veces su corriente nominal en el arranque; si el grupo no lo tolera, la tensión cae, el motor no arranca y el alternador sufre.',
      },
      {
        tipo: 'listado',
        titulo: 'Los 5 datos que definen la elección:',
        items: [
          'Carga simultánea real y factor de potencia: no todas las cargas funcionan al mismo tiempo',
          'Tipo de arranque de las cargas más pesadas (motores, compresores, bombas)',
          'Monofásico o trifásico, según las cargas y la red del lugar',
          'Autonomía necesaria y consumo por hora: definen el tanque y el costo operativo',
          'Si puede haber un segundo sin energía (transferencia automática) o no (arranque manual)',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'En gas natural el consumo se mide en metros cúbicos por hora y no requiere tanque ni reposición, a diferencia del diésel. A cambio hay que prever la alimentación de gas, el regulador y la ventilación. En los equipos cabinados el gabinete ya contempla insonorización e ignifugado para intemperie.',
      },
      {
        tipo: 'parrafo',
        texto:
          'En comercios y plantas el esquema habitual es grupo más tablero de transferencia automática: cuando cae la red, el tablero conmuta y el grupo toma la carga; cuando vuelve, conmuta de nuevo y el grupo se detiene. En viviendas muchas veces alcanza con una alimentación selectiva de los circuitos esenciales.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre grupos electrógenos',
        items: [
          {
            pregunta: '¿Cuál es la diferencia entre kVA y kW?',
            respuesta:
              'El kVA es la potencia aparente y el kW la potencia activa que realmente hace trabajo. Se relacionan por el factor de potencia: un equipo de 10 kVA con factor 0,8 entrega unos 8 kW útiles. Por eso hay que comparar siempre en la misma unidad.',
          },
          {
            pregunta: '¿Conviene un grupo a gas o a diésel?',
            respuesta:
              'El gas natural es muy conveniente donde ya hay red y el equipo va a funcionar muchas horas, porque no hay tanque ni reposición. El diésel gana donde no hay gas o se necesita autonomía larga sin depender de la red.',
          },
          {
            pregunta: '¿Puedo conectar toda la casa a un grupo electrógeno?',
            respuesta:
              'Se puede, pero no siempre conviene. Lo habitual es alimentar los circuitos esenciales: heladera, iluminación, seguridad, internet y algunos tomacorrientes. Alimentar todo obliga a un equipo más grande y más caro.',
          },
          {
            pregunta: '¿Qué mantenimiento necesita un grupo electrógeno?',
            respuesta:
              'Aceite y filtros según horas de uso, control de batería, prueba de arranque periódica y una prueba de carga al menos una vez al año. La prueba de carga es la que revela si el equipo realmente puede con la demanda.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/noticias/grupos-electrogenos-electropower-grupo-galan',
        texto: 'Ver los modelos destacados de la alianza ElectroPower + Grupo Galán',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Saber cómo aseguramos la energía en industrias',
      },
    ],
    pendientes: [
      'Tabla de consumo y precios por modelo a gas para publicar',
      'Qué modelos recomiendan como entrada para casa, comercio y planta',
      'Si el servicio postventa incluye prueba de carga y con qué frecuencia',
    ],
  },
  {
    slug: 'potencia-habilitacion-fabrica',
    titulo: 'Ampliación de potencia industrial: transformador y media tensión en una fábrica',
    subtitulo:
      'Cuando una fábrica suma máquinas, el límite deja de estar en el tablero y pasa a estar en la red: factibilidad, transformador propio y, en consumos altos, media tensión.',
    fecha: '2026-07-22',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Cómo se resuelve la ampliación de potencia de una planta industrial: relevamiento de cargas, factibilidad, transformador propio y tendido de media tensión en 13,2 kV o 33 kV.',
    seoTitle: 'Ampliación de Potencia Industrial: Transformador y MT',
    seoDescription:
      'Guía para ampliar la potencia de una fábrica: relevamiento de cargas, factibilidad, transformador propio y media tensión de 13,2 kV o 33 kV.',
    keywords:
      'ampliacion potencia industrial, transformador para industria, media tension fabrica, factibilidad electrica industrial, subestacion transformadora, suministro electrico planta',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'En una fábrica, ampliar potencia casi nunca se resuelve cambiando la térmica general. A partir de cierto consumo la distribuidora no puede entregar más desde la red de baja tensión y hay que pasar a un transformador propio y, si el salto es grande, a media tensión.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'La señal típica es que la planta empieza a quedar corta: salta la protección general cuando arrancan dos líneas juntas, aparecen caídas de tensión al arrancar motores o la factibilidad original ya no alcanza para las máquinas nuevas.',
      },
      {
        tipo: 'listado',
        titulo: 'Etapas del proyecto, en orden:',
        items: [
          'Relevamiento de cargas nuevas y existentes, con factor de simultaneidad y potencia de arranque',
          'Consulta de factibilidad ante la distribuidora en el punto de suministro',
          'Adecuación de pilar, medición y alimentación principal',
          'Montaje o cambio de transformador propio y sus protecciones asociadas',
          'Tendido de media tensión (13,2 kV o 33 kV) y subestación cuando el consumo lo exige',
          'Ensayos, puesta en marcha y documentación para la habilitación',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'La media tensión cambia el proyecto: requiere celdas de entrada, transformador, protecciones de MT, coordinación con la distribuidora para los operativos de corte y equipo con experiencia para operar. Nada de eso se improvisa, y los tiempos de la distribuidora son parte del plan, no una sorpresa.',
      },
      {
        tipo: 'parrafo',
        texto:
          'El dimensionamiento no se elige por catálogo: sale de las cargas actuales, de la potencia de arranque de los equipos y de la proyección de crecimiento. Un transformador chico obliga a ampliar de nuevo; uno sobredimensionado encarece la inversión y las pérdidas. El punto medio lo define el relevamiento, no la costumbre.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre ampliación industrial',
        items: [
          {
            pregunta: '¿Cuándo conviene pasar a media tensión?',
            respuesta:
              'Cuando la potencia requerida supera la que la distribuidora puede entregar en baja tensión, o cuando la distancia y la caída de tensión hacen inviable una alimentación de BT. Es una decisión que sale del relevamiento y de la factibilidad, no de una regla fija.',
          },
          {
            pregunta: '¿Cuánto demora una ampliación industrial?',
            respuesta:
              'El montaje eléctrico puede resolverse en semanas, pero el plazo total depende de la factibilidad y de la obra de la distribuidora, que puede extenderse más. Por eso conviene iniciar el trámite en paralelo a la compra de las máquinas.',
          },
          {
            pregunta: '¿Se puede ampliar sin cortar la producción?',
            respuesta:
              'En la mayoría de los casos sí. Se planifican etapas y se coordinan los cortes con la distribuidora en ventanas de baja actividad. La clave es programarlos, no improvisarlos.',
          },
          {
            pregunta: '¿Siempre hace falta un transformador propio?',
            respuesta:
              'No. Muchas plantas amplían dentro de baja tensión con refuerzo de pilar y alimentación. El transformador aparece cuando la potencia o la tensión lo requieren, y eso lo define el relevamiento.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/servicios/transformadores',
        texto: 'Ver el servicio de transformadores',
      },
      {
        tipo: 'enlace',
        url: '/servicios/media-tension',
        texto: 'Ver el servicio de media tensión',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer las soluciones para industrias en zona norte',
      },
    ],
    pendientes: [
      'Rango de plazos reales de factibilidad según su experiencia',
      'Potencia máxima que suelen resolver en baja tensión antes de pasar a media tensión',
    ],
  },
  {
    slug: 'costo-instalacion-electrica-2026',
    titulo: '¿Cuánto cuesta una instalación eléctrica en 2026? Guía de precios',
    subtitulo:
      'No existe un precio único: existe un precio para un alcance concreto. Te mostramos qué compone el costo y cómo comparar presupuestos sin equivocarte.',
    fecha: '2026-09-12',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Cuánto puede costar una instalación eléctrica en 2026, qué variables hacen subir o bajar el precio y cómo pedir un presupuesto que realmente sirva.',
    seoTitle: 'Costo de Instalación Eléctrica 2026: Precios y Variables',
    seoDescription:
      'Guía de precios 2026 para instalaciones eléctricas: qué compone el costo, por qué dos presupuestos difieren y cómo pedir un presupuesto confiable en zona norte.',
    keywords:
      'costo instalacion electrica 2026, precio instalacion electrica, cuanto sale instalar electricidad, presupuesto electricista zona norte, precio por punto electrico',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'No existe el precio de una instalación eléctrica: existe un precio para un alcance concreto. Un mismo ambiente sale distinto según los materiales, el estado previo y la cantidad de puntos. Lo útil no es pedir un número suelto, sino entender qué lo compone.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Los presupuestos que no aclaran el alcance terminan en discusión. Un presupuesto serio dice qué se hace, con qué materiales, qué no incluye y en cuántas etapas. Si falta alguno de esos puntos, el número no sirve para comparar.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué compone el costo:',
        items: [
          'Mano de obra: horas de instalación, dirección y puesta en marcha',
          'Materiales: cable, cañerías, cajas, térmicas, disyuntor, tablero y accesorios',
          'Pilar y medidor: nuevo, reubicación o adecuación',
          'Puesta a tierra: jabalina, conductor y medición',
          'Obra civil: canalizaciones, aperturas y cierres',
          'Trámites y documentación: factibilidad y habilitaciones, si aplican',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Dos trabajos con el mismo destino pueden diferir mucho: refaccionar sobre una instalación existente no es lo mismo que hacer obra nueva, y dejar las canalizaciones ocultas no es lo mismo que instalación a la vista. También cambia el costo según se elijan materiales de primera línea o los mínimos aceptables.',
      },
      {
        tipo: 'parrafo',
        texto:
          'Los valores se mueven con los materiales y con el alcance de cada trabajo, por eso no publicamos un número fijo: el presupuesto se arma con el relevamiento. Lo que sí se puede comparar es la estructura: cuántos puntos, qué materiales, si incluye tablero, puesta a tierra, medición y documentación.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre precios',
        items: [
          {
            pregunta: '¿Cómo se cobra una instalación eléctrica?',
            respuesta:
              'Se puede cobrar por punto, por ambiente o por trabajo completo. Para obras grandes conviene un presupuesto por etapas, con materiales y mano de obra detallados por separado.',
          },
          {
            pregunta: '¿Por qué dos electricistas cobran distinto por lo mismo?',
            respuesta:
              'Porque lo mismo no siempre es lo mismo: cambian los materiales, el tiempo, la documentación incluida y si el trabajo contempla medición de puesta a tierra. Compará alcance, no solo el número final.',
          },
          {
            pregunta: '¿El presupuesto incluye los materiales?',
            respuesta:
              'Depende del acuerdo. Podemos cotizar solo mano de obra, si el cliente aporta los materiales, o llave en mano con materiales provistos por nosotros. En el segundo caso el precio es más previsible y hay un solo responsable.',
          },
          {
            pregunta: '¿Se puede pagar en etapas?',
            respuesta:
              'En trabajos grandes sí. Lo habitual es dividir por avance de obra, con un anticipo de materiales y pagos contra etapas terminadas.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar presupuesto',
      },
    ],
    pendientes: [
      'Tabla de rangos de precio actualizada (por punto, tablero completo y puesta a tierra)',
      'Forma de pago y vigencia de los presupuestos',
      'Definir si publican un caso con números reales (sin nombre del cliente)',
    ],
  },
  {
    slug: 'puesta-a-tierra-por-que-es-obligatoria',
    titulo: 'Puesta a tierra: por qué es obligatoria y cómo se verifica',
    subtitulo:
      'El disyuntor diferencial no funciona bien sin una buena puesta a tierra. Te explicamos cómo se instala, cómo se mide y por qué no se puede saltear.',
    fecha: '2026-09-08',
    tipo: 'consejo',
    categoria: 'Seguridad',
    destacado: false,
    extracto:
      'La puesta a tierra protege a las personas y a los equipos. Esto es lo que hay que saber sobre su instalación, su medición y su mantenimiento.',
    seoTitle: 'Puesta a Tierra: Por Qué es Obligatoria y Cómo se Verifica',
    seoDescription:
      'Qué es la puesta a tierra, por qué es obligatoria, cómo se mide con telurómetro y cada cuánto revisarla. ElectroPower, zona norte de Buenos Aires.',
    keywords:
      'puesta a tierra, jabalina puesta a tierra, medicion puesta a tierra, telurómetro, instalacion electrica segura, norma aea puesta a tierra',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'La puesta a tierra es el único camino que tiene la corriente de falla para irse sin pasar por las personas. Y es condición para que el disyuntor diferencial actúe a tiempo: sin tierra, tu protección más importante puede llegar tarde.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Una masa metálica sin tierra (una heladera, la carcasa de una herramienta, un tablero) queda flotando. Si falla la aislación, esa masa queda con tensión y quien la toque recibe la descarga. Con tierra, la falla circula por el conductor de protección y dispara la protección.',
      },
      {
        tipo: 'listado',
        titulo: 'Cómo se instala y se verifica:',
        items: [
          'Jabalina de cobre enterrada y conductor de protección dedicado hacia cada circuito',
          'Continuidad verificada en todas las masas metálicas',
          'Medición con telurómetro del valor de resistencia de tierra',
          'Valor dentro del máximo que exige la reglamentación vigente',
          'Protocolo con la medición, para habilitaciones y seguros',
          'Revisión periódica: terrenos y conexiones se degradan con el tiempo',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'El valor exigido depende del esquema de protección y del tipo de instalación, por eso no sirve poner una jabalina y listo: hay que medir. Una tierra sin medir es una promesa, no una protección.',
      },
      {
        tipo: 'parrafo',
        texto:
          'En viviendas y comercios de la zona es habitual encontrar jabalinas enterradas pero nunca medidas, o conductores de tierra cortados en alguna reforma. La solución es medir, reparar la continuidad y dejar registro.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre puesta a tierra',
        items: [
          {
            pregunta: '¿Qué valor tiene que dar la puesta a tierra?',
            respuesta:
              'Depende del esquema de protección y del tipo de instalación. Como criterio de trabajo se busca que el valor de resistencia asegure la actuación de la protección diferencial frente a una falla. Lo importante es medirlo con telurómetro y documentarlo, no suponerlo.',
          },
          {
            pregunta: '¿Se puede poner una jabalina sin medir?',
            respuesta:
              'Técnicamente se puede, pero no aporta ninguna garantía. Sin medición no sabés si la tierra funciona, y una tierra mal hecha da una falsa sensación de seguridad.',
          },
          {
            pregunta: '¿Mi instalación vieja tiene puesta a tierra?',
            respuesta:
              'No siempre. Muchas instalaciones antiguas se hicieron sin tierra, o con el conductor de tierra interrumpido por reformas. Se resuelve con un relevamiento de continuidad y con la instalación o recolocación de la jabalina.',
          },
          {
            pregunta: '¿La puesta a tierra necesita mantenimiento?',
            respuesta:
              'Sí. Las conexiones se aflojan, los terrenos cambian y los conductores se dañan. Una medición periódica es la forma de comprobar que sigue funcionando.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Ver el servicio de instalaciones eléctricas con puesta a tierra',
      },
    ],
    pendientes: [
      'Valores concretos que adoptan o garantizan y con qué telurómetro certifican',
      'Frecuencia de medición recomendada y si ofrecen plan de verificación anual',
      'Dato real de casos de tierra mal ejecutada detectados',
    ],
  },
  {
    slug: 'tablero-monofasico-trifasico-diferencias',
    titulo: 'Tablero monofásico o trifásico: cuál necesito y cómo se identifican',
    subtitulo:
      'Saber si tu instalación es monofásica o trifásica define qué equipos podés conectar y qué necesitás para ampliar. Y se identifica en el pilar o el medidor, no a ojo.',
    fecha: '2026-08-28',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Diferencias entre tablero monofásico y trifásico: cómo identificarlos, cuándo hace falta el trifásico y qué implica el cambio de instalación.',
    seoTitle: 'Tablero Monofásico o Trifásico: Diferencias y Cómo Elegir',
    seoDescription:
      'Diferencias entre tablero monofásico y trifásico: cómo identificarlos, cuándo se necesita cada uno y qué implica pasar de uno a otro. Guía de ElectroPower.',
    keywords:
      'tablero monofasico trifasico, diferencias monofasico trifasico, tablero electrico trifasico, potencia electrica casa, pasar a trifasico, 380 220',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Monofásico usa una fase y un neutro (220 V entre ambos). Trifásico usa tres fases y neutro, con 380 V entre fases. En una casa o comercio el trifásico aparece cuando las cargas o la potencia contratada lo justifican: motores, aires de gran porte, talleres o consumo repartido.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'No conviene probar cambiando una térmica ni asumir que porque hay tres cables en el pilar ya hay trifásico. Un tablero mal conectado entre fases puede poner 380 V en un equipo de 220 V y quemarlo al instante.',
      },
      {
        tipo: 'listado',
        titulo: 'Cómo identificarlo:',
        items: [
          'Contá los conductores de entrada sin contar el de tierra: dos suele ser monofásico, cuatro trifásico',
          'Mirá el medidor y la llave de entrada: su tipo indica el esquema',
          'Revisá si hay equipos trifásicos funcionando (motores, aires de gran porte)',
          'Consultá la factura: el tipo de tarifa y la potencia orientan',
          'Ante la duda, que un electricista habilitado lo mida con pinza y multímetro',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'El paso de monofásico a trifásico requiere factibilidad de la distribuidora, adecuación del pilar y un tablero con protecciones dimensionadas. Es un cambio de instalación, no un trámite de oficina. Y desbloquea equipos y potencia que en monofásico no tenés.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre tableros',
        items: [
          {
            pregunta: '¿Puedo tener 220 V y trifásico al mismo tiempo?',
            respuesta:
              'Sí. Una instalación trifásica tiene 380 V entre fases y 220 V entre cada fase y el neutro. Por eso conviven tomas de 220 V con equipos trifásicos.',
          },
          {
            pregunta: '¿Cómo sé si necesito cambiar a trifásico?',
            respuesta:
              'Si necesitás motores trifásicos, equipos de gran porte en cantidad o una potencia que la red monofásica no puede entregarte. La decisión se confirma con la factibilidad de la distribuidora.',
          },
          {
            pregunta: '¿Pasar a trifásico sale más caro?',
            respuesta:
              'Sí, porque implica adecuación de pilar, medidor y tablero, además del trámite. A cambio, desbloquea equipos y potencia que en monofásico no tenés.',
          },
          {
            pregunta: '¿Puedo usar un equipo trifásico en una casa monofásica?',
            respuesta:
              'No directamente. Algunos equipos pueden alimentarse con monofásico si tienen esa variante, pero un motor trifásico no funciona con una sola fase. Hay que ver el equipo y la instalación.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Conocer el servicio de tableros e instalaciones eléctricas',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Pedir asesoramiento sobre tu tablero',
      },
    ],
    pendientes: [
      'Tabla de potencias típicas en baja tensión por esquema que quieran publicar',
      'Confirmar si ofrecen la conversión a trifásico como servicio y un caso real',
    ],
  },
  {
    slug: 'corte-de-luz-en-casa-que-hacer',
    titulo: 'Se cortó la luz en casa: cómo saber si es la red o tu instalación',
    subtitulo:
      'Antes de llamar o tocar el tablero hay una forma ordenada de saber dónde está la falla. Este checklist evita pérdidas de tiempo y, sobre todo, riesgos.',
    fecha: '2026-08-20',
    tipo: 'consejo',
    categoria: 'Seguridad',
    destacado: false,
    extracto:
      'Paso a paso para distinguir un corte de red, un problema en el pilar o una falla interna, y saber cuándo conviene llamar en vez de insistir con la térmica.',
    seoTitle: 'Se Cortó la Luz en Casa: ¿Es la Red o tu Instalación?',
    seoDescription:
      'Cómo saber si un corte de luz es de la red o de tu instalación: revisá vecinos, tablero y pilar. Cuándo llamar a un electricista en zona norte.',
    keywords:
      'se corto la luz, corte de luz en casa, sin luz en casa, luz cortada solo en mi casa, termica que salta, problema en el pilar',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'El primer dato no es el tablero: son los vecinos. Si el corte abarca la manzana, es de la red y lo gestiona la distribuidora. Si tus vecinos tienen luz y vos no, la falla está en tu pilar o en tu instalación, y ahí sí podés hacer algo.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Si el problema es tuyo, el tablero es el segundo punto de control. La mayoría de los casos se resuelven en un orden simple, siempre sin hacer nada que no puedas hacer con seguridad.',
      },
      {
        tipo: 'listado',
        titulo: 'Checklist, en orden:',
        items: [
          'Confirmá si el corte es de la manzana o solo tuyo',
          'Fijate si bajó la térmica general o el disyuntor, y en qué momento',
          'Si vuelve a bajar al instante, no la reinicies varias veces: hay una falla activa',
          'Desconectá los equipos que estén cerca de donde se originó y probá una sola vez más',
          'Observá el pilar por fuera: medidor sin display, marcas de calor o humedad',
          'No abras el pilar ni toques cables pelados: hay tensión aunque parezca cortada',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Cuando el diferencial baja al enchufar algo puntual, el mensaje es claro: ese equipo o ese circuito tiene una falla. Probarlo una y otra vez no arregla nada y puede dañar el aparato. Lo mismo aplica a la térmica que salta sin causa visible: hay una sobrecarga o un cortocircuito esperando.',
      },
      {
        tipo: 'parrafo',
        texto:
          'Si el corte es de red, la gestión es de la distribuidora y conviene reportarlo. Si el problema es interno y no se resuelve desconectando una carga, un electricista habilitado lo diagnostica en la visita y evita que un intento casero termine en un siniestro.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes ante un corte de luz',
        items: [
          {
            pregunta: '¿Por qué se corta la luz solo en mi casa?',
            respuesta:
              'Puede ser una sobrecarga, una falla en un circuito o un problema en el pilar o la conexión. Si los vecinos tienen luz, descartá la red y revisá tablero y pilar con cuidado; si no encontrás la causa, llamá a un electricista.',
          },
          {
            pregunta: '¿Está bien reiniciar la térmica varias veces?',
            respuesta:
              'No. Si vuelve a bajar inmediatamente hay una falla activa, y reiniciarla insiste en un circuito que no está en condiciones. Desconectá cargas y, si persiste, llamá a un profesional.',
          },
          {
            pregunta: '¿Cómo distingo si es la red o mi instalación?',
            respuesta:
              'Mirá si afecta a los vecinos. Si también se cortó en la manzana, es de red. Si solo afecta tu casa, el problema está de tu lado, sea en el pilar o en la instalación interna.',
          },
          {
            pregunta: '¿Puedo revisar el pilar yo mismo?',
            respuesta:
              'No conviene abrirlo. El pilar tiene tensión y su apertura está reservada a personal habilitado. A lo sumo, miralo por fuera y observá el estado del medidor y de los cables.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=Hola%2C%20tengo%20un%20corte%20de%20luz%20en%20casa%20y%20necesito%20asistencia.`,
        texto: 'Escribir para asistencia por corte de luz',
      },
      {
        tipo: 'enlace',
        url: '/electricista-en-escobar',
        texto: 'Ver el servicio eléctrico en Escobar y alrededores',
      },
    ],
    pendientes: [
      'Confirmar si ofrecen guardia 24 hs también para el diagnóstico de un corte',
      'Link o instrucciones de reporte de EDENOR/EDESUR que quieran recomendar',
      'Dato real de cuántos cortes que reciben terminan siendo internos',
    ],
  },
  {
    slug: 'ampliar-potencia-edenor-cuanto-tarda',
    titulo: 'Ampliar la potencia contratada con EDENOR o EDESUR: cuánto tarda y cómo se pide',
    subtitulo:
      'Estás al límite y salta la térmica: sumar un aire, un horno o una bomba exige ampliar la potencia ante la distribuidora. Así es el proceso, paso a paso.',
    fecha: '2026-08-06',
    tipo: 'consejo',
    categoria: 'Energía',
    destacado: false,
    extracto:
      'Cómo ampliar la potencia eléctrica contratada ante EDENOR o EDESUR: factibilidad, cambio de medidor o pilar, documentación y tiempos estimados.',
    seoTitle: 'Ampliar Potencia con EDENOR o EDESUR: Cuánto Tarda',
    seoDescription:
      'Guía para ampliar la potencia contratada ante EDENOR o EDESUR: factibilidad, cambio de medidor o pilar, documentación y tiempos estimados en zona norte.',
    keywords:
      'ampliar potencia edenor, ampliar potencia edesur, cambiar potencia contratada, cambio de medidor, factibilidad edenor, aumentar kw contratados',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Cuando la térmica general empieza a saltar cada vez que encendés algo grande, el problema no es el aparato: es la potencia contratada. Para ampliarla hay que pedir una factibilidad a la distribuidora; no se resuelve desde el tablero.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Cada suministro tiene una potencia contratada según su categoría de tarifa. Un aire acondicionado grande, un horno eléctrico, una bomba o un equipo de producción pueden superarla. La señal es clara: saltos frecuentes y caídas de tensión al arrancar.',
      },
      {
        tipo: 'listado',
        titulo: 'Cómo se pide, paso a paso:',
        items: [
          'Relevar la potencia nueva que necesitás y con qué cargas reales',
          'Presentar la factibilidad ante la distribuidora en tu punto de suministro',
          'Aprobación técnica y condiciones de obra de la distribuidora',
          'Adecuar pilar, cableado y medidor con instalador habilitado',
          'Inspección de la distribuidora y activación del nuevo servicio',
          'Verificar el nuevo valor contratado en la factura',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Los tiempos los maneja la distribuidora y dependen de la obra: cuando solo hay cambio de medidor puede resolverse relativamente rápido; cuando hay que reforzar el pilar o la red, el plazo se estira. Por eso el consejo es arrancar la factibilidad en paralelo a la compra del equipo que va a consumir esa energía.',
      },
      {
        tipo: 'parrafo',
        texto:
          'Si tu consumo es de vivienda o comercio pequeño, esto se resuelve en baja tensión. Si sos una planta y el salto es grande, la misma necesidad puede derivar en transformador o media tensión, con un proyecto más amplio.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre ampliación de potencia',
        items: [
          {
            pregunta: '¿Cuánto tarda ampliar la potencia?',
            respuesta:
              'Depende de la distribuidora y del tipo de obra. Si alcanza con cambio de medidor suele ser más rápido; si hay que reforzar el pilar o la red, el plazo aumenta. El trámite se inicia con la factibilidad y el tiempo corre desde ahí.',
          },
          {
            pregunta: '¿Puedo ampliar la potencia yo mismo?',
            respuesta:
              'No. La instalación y el cambio de medidor los debe hacer un electricista o instalador habilitado, y la conexión final la habilita la distribuidora previa inspección.',
          },
          {
            pregunta: '¿Qué pasa si consumo más de lo contratado?',
            respuesta:
              'Cuanto más te excedés, más probable es que actúe la protección del medidor o que salte tu térmica general. Consumir por encima de la potencia contratada de forma sostenida es causa típica de cortes y de recargos.',
          },
          {
            pregunta: '¿Cuánta potencia necesito?',
            respuesta:
              'Se calcula relevando las cargas simultáneas y su potencia, con margen para los arranques. No se define por lo que dijo el vecino. Un relevamiento evita pagar de más o quedar corto otra vez.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/noticias/potencia-habilitacion-fabrica',
        texto: 'Ampliación de potencia industrial: transformador y media tensión',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar un presupuesto de ampliación',
      },
    ],
    pendientes: [
      'Rango de tiempos reales que manejan según sus trámites',
      'Pasos exactos por zona EDENOR y EDESUR y diferencias de categoría tarifaria',
      'Confirmar si ofrecen el trámite de factibilidad como servicio y qué incluye',
    ],
  },
  {
    slug: 'mantenimiento-electrico-preventivo-pymes',
    titulo: 'Mantenimiento eléctrico preventivo para PYMES: por qué conviene',
    subtitulo:
      'La falla eléctrica no avisa, pero el mantenimiento preventivo la puede anticipar. Esto es lo que revisamos en una planta o un comercio, y por qué se paga solo.',
    fecha: '2026-07-10',
    tipo: 'consejo',
    categoria: 'Energía',
    destacado: false,
    extracto:
      'Termografía, torque de conexiones, protecciones y puesta a tierra: el plan preventivo que evita paradas y sirve como respaldo para el seguro y las auditorías.',
    seoTitle: 'Mantenimiento Eléctrico Preventivo para PYMES',
    seoDescription:
      'Por qué conviene el mantenimiento eléctrico preventivo en PYMES: termografía, torque, protecciones e informes técnicos. ElectroPower, zona norte.',
    keywords:
      'mantenimiento electrico preventivo pymes, termografia electrica, plan mantenimiento electrico, auditoria electrica planta, mantenimiento tableros',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Una parada no planificada casi siempre cuesta más que un año de mantenimiento preventivo. El problema es que la falla eléctrica no avisa: se acumula en conexiones flojas, aislaciones degradadas y protecciones descalibradas hasta que un día para todo.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'El mantenimiento preventivo reemplaza la urgencia por un plan: se inspecciona, se mide y se corrige por prioridad, en horarios que no frenan la operación. Y deja un informe que sirve para gerencia, para el seguro y para la habilitación.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué incluye un plan serio:',
        items: [
          'Inspección termográfica de tableros y conexiones, que detecta puntos calientes antes de que fallen',
          'Torque y ajuste de bornes, la causa más común de fallas por calentamiento',
          'Verificación y ensayo de protecciones, con calibración cuando corresponde',
          'Medición de puesta a tierra y continuidad de masas',
          'Estado de cables, canalizaciones, aislaciones y ventilación de tableros',
          'Limpieza técnica y orden de tableros',
          'Informe con hallazgos, criticidad y plan de acciones',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'La termografía es la herramienta que más valor entrega: muestra una conexión recalentando cuando todavía no falló. Lo mismo pasa con el torque: un borne flojo es un punto caliente esperando una carga alta. Detectarlos en una visita programada cuesta una fracción de lo que cuesta un tablero quemado.',
      },
      {
        tipo: 'parrafo',
        texto:
          'El valor del mantenimiento preventivo está en encontrar el hallazgo antes de que se convierta en parada: un borne flojo, una protección mal calibrada o una conexión que levanta temperatura. Detectarlo en una visita programada cuesta una fracción de lo que cuesta reparar el tablero quemado y reprogramar la producción.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre mantenimiento',
        items: [
          {
            pregunta: '¿Cada cuánto se hace el mantenimiento preventivo?',
            respuesta:
              'Como referencia general, una visita anual alcanza para instalaciones de uso moderado; en plantas con turnos continuos o ambientes exigentes se recomienda cada seis meses. La frecuencia se define según criticidad y hallazgos.',
          },
          {
            pregunta: '¿El mantenimiento obliga a cortar la producción?',
            respuesta:
              'No necesariamente. Gran parte del trabajo (termografía, inspección, limpieza) se hace con la instalación en marcha. Los ajustes que requieren corte se programan en ventanas de baja actividad.',
          },
          {
            pregunta: '¿El informe sirve para el seguro o la habilitación?',
            respuesta:
              'Sí. Un informe con mediciones y hallazgos es documentación de respaldo para auditorías de aseguradoras, habilitaciones y requerimientos internos de la empresa.',
          },
          {
            pregunta: '¿Conviene para un comercio chico o solo para industrias?',
            respuesta:
              'Un comercio con tablero cargado, aires, heladeras o iluminación puede beneficiarse igual. El alcance se ajusta al tamaño: no hace falta un plan industrial para una PYME.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer el plan de mantenimiento para industrias y PYMES',
      },
    ],
    pendientes: [
      'Frecuencia y alcance exactos que ofrecen, con precios del plan',
      'Herramientas con las que trabajan (marca de cámara termográfica y telurómetro)',
    ],
  },
  {
    slug: 'urgencia-electrica-24-horas-que-hacer',
    titulo: 'Chispas, olor a quemado o humo: qué hacer ante una emergencia eléctrica',
    subtitulo:
      'Hay fallas que no admiten esperar. Si hay chispas, olor a quemado o humo, el orden de los pasos es lo que evita un incendio. Así se actúa.',
    fecha: '2026-08-02',
    tipo: 'consejo',
    categoria: 'Seguridad',
    destacado: false,
    extracto:
      'Cómo actuar ante chispas, humo u olor a quemado, qué NO hacer y cuándo llamar a un electricista de guardia 24 horas en Escobar y Zona Norte.',
    seoTitle: 'Emergencia Eléctrica: Chispas, Humo u Olor a Quemado',
    seoDescription:
      'Qué hacer ante una emergencia eléctrica: chispas, humo u olor a quemado. Pasos seguros, qué no hacer y cuándo llamar a un electricista 24 horas en zona norte.',
    keywords:
      'emergencia electrica, chispas tomacorriente, olor a quemado tablero, humo instalacion electrica, electricista 24 horas zona norte, electricista urgencias',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Una térmica que salta es una molestia; un tablero que chispea o huele a quemado es un riesgo de incendio. Ante esos signos el objetivo no es volver a tener luz, es cortar la energía y no exponerse.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'El origen del riesgo es simple: una conexión floja o un conductor dañado se calienta, carboniza la aislación y genera un arco. Ese arco puede inflamar lo que tenga cerca. Cuanto antes se corte la energía, menor la chance de que escale.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué hacer, en orden:',
        items: [
          'Cortá la energía desde la llave general o el disyuntor, si podés hacerlo sin riesgo',
          'No toques el tablero con las manos húmedas ni parado sobre agua',
          'Si hay humo, alejá a las personas, ventilá y no uses agua para apagar',
          'Desconectá el equipo que originó la falla si es seguro hacerlo',
          'No reinicies la protección: si hay arco u olor, la falla sigue activa',
          'Llamá a un servicio con guardia real 24 horas',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Qué NO hacer:',
        items: [
          'No abrir el pilar ni intervenir la acometida',
          'No insistir reiniciando la térmica varias veces',
          'No usar agua ni extintores inadecuados sobre equipos energizados',
          'No dejar la instalación energizada hasta que venga alguien',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'En un comercio o una industria esta situación se trata como una parada con riesgo: se aísla el sector, se avisa al responsable y se llama a quien tenga respuesta inmediata. Después de la emergencia viene lo importante: encontrar la causa (sobrecarga, conexión suelta, cable dañado o protección inadecuada) para que no se repita.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes ante una emergencia',
        items: [
          {
            pregunta: '¿Cuándo una falla eléctrica es una urgencia real?',
            respuesta:
              'Cuando hay chispas, humo, olor a quemado, un tomacorriente que se calienta o una protección que salta de forma reiterada. También si hay agua sobre una instalación energizada. En esos casos no se espera: se corta la energía y se llama.',
          },
          {
            pregunta: '¿Qué hago si un tomacorriente se calienta?',
            respuesta:
              'Dejá de usarlo, desconectá los equipos y cortá ese circuito. Un toma caliente casi siempre es una conexión floja; seguir usándolo es la forma más rápida de llegar a un arco eléctrico.',
          },
          {
            pregunta: '¿Puedo apagar con agua un principio de incendio eléctrico?',
            respuesta:
              'Nunca. El agua conduce y sobre una instalación energizada es peligrosa. Cortá la energía y usá un extintor apto (CO2 o polvo) solo si estás seguro de lo que hacés; ante la duda, evacuá y llamá a bomberos.',
          },
          {
            pregunta: '¿Atienden de madrugada, fines de semana y feriados?',
            respuesta:
              'Sí. ElectroPower cuenta con servicio de guardia 24 horas para urgencias eléctricas en Escobar y toda la zona norte. Se avisa por WhatsApp y se coordina la asistencia.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/electricista-24-horas',
        texto: 'Ver el servicio de Electricista 24 horas en Escobar y Zona Norte',
      },
      {
        tipo: 'parrafo',
        texto:
          'Las fallas más comunes que atendemos en hogares y comercios de Escobar, Garín, Matheu y el resto de la zona norte son térmicas que saltan al enchufar varios equipos, tomacorrientes que se calientan y luces que titilan. Todas tienen solución en una visita, pero si hay chispas u olor a quemado, no esperes.',
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Conocer el servicio de instalaciones eléctricas',
      },
    ],
    pendientes: [
      'Confirmar cobertura real y zonas de la guardia 24 horas',
      'Tiempo de respuesta promedio que puedan declarar',
      'WhatsApp de urgencias y si quieren un botón o teléfono específico',
    ],
  },
  {
    slug: 'electropower-ampliacion-electrica-planta-industrial',
    titulo: 'Ampliación eléctrica de una planta industrial: cómo se planifica paso a paso',
    subtitulo:
      'Relevamiento, factibilidad, transformador y media tensión: el orden de un proyecto que no debería frenar la producción.',
    fecha: '2026-09-10',
    tipo: 'consejo',
    categoria: 'Obras',
    destacado: false,
    extracto:
      'Cómo se planifica una ampliación de potencia industrial: relevamiento de cargas, factibilidad con la distribuidora, transformador, media tensión y puesta en marcha por etapas.',
    seoTitle: 'Ampliación Eléctrica Industrial: Cómo Planificarla',
    seoDescription:
      'Relevamiento, factibilidad, transformador y media tensión: los pasos para planificar una ampliación eléctrica industrial sin frenar la producción.',
    keywords:
      'ampliacion electrica industrial, ampliacion de potencia planta, transformador industrial, media tension, factibilidad distribuidora, electropower',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Cuando una planta necesita más potencia, el proyecto empieza antes de comprar un transformador: empieza con un relevamiento de cargas y con la factibilidad del punto de suministro. Ese orden evita comprar equipo que después no se puede conectar.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'El relevamiento define la demanda actual y la proyectada, las cargas de arranque, la capacidad de los tableros y el estado de la puesta a tierra. Con esos datos se define si alcanza con reforzar la alimentación en baja tensión o si el proyecto necesita transformador y media tensión.',
      },
      {
        tipo: 'listado',
        titulo: 'Las etapas del proyecto:',
        items: [
          'Relevamiento y mediciones de la instalación existente',
          'Gestión de factibilidad y coordinación con la distribuidora',
          'Montaje o cambio de transformador y tablero principal',
          'Tendido y conexión de la alimentación en baja o media tensión',
          'Ensayos, puesta en marcha y documentación de la obra',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Los cortes se planifican en ventanas de baja actividad y se coordinan con la distribuidora. La obra avanza por etapas para que la planta mantenga su operación y cada parte quede probada antes de pasar a la siguiente.',
      },
      {
        tipo: 'parrafo',
        texto:
          'Si tu industria está al límite de potencia, el punto de partida es el mismo: un relevamiento. Después se define el proyecto y se ejecuta en etapas planificadas.',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer las soluciones eléctricas para industrias',
      },
      {
        tipo: 'enlace',
        url: '/noticias/potencia-habilitacion-fabrica',
        texto: 'Leer la guía: ampliación de potencia industrial, transformador y media tensión',
      },
    ],
  },
  {
    slug: 'electropower-contrato-mantenimiento-electrico',
    titulo: 'Contrato de mantenimiento eléctrico: qué debe incluir antes de firmar',
    subtitulo:
      'Alcance, frecuencia, informes y respuesta ante urgencias: los puntos que definen si el contrato sirve o solo suma un papel.',
    fecha: '2026-09-15',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Qué debe incluir un contrato de mantenimiento eléctrico: alcance, frecuencia, informes técnicos, guardia y criterios para comparar propuestas.',
    seoTitle: 'Contrato de Mantenimiento Eléctrico: Qué Debe Incluir',
    seoDescription:
      'Alcance, frecuencia, informes y guardia: los puntos clave de un contrato de mantenimiento eléctrico y cómo comparar propuestas.',
    keywords:
      'contrato mantenimiento electrico, mantenimiento preventivo industrial, guardia electricista, plan mantenimiento planta, electropower',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Un contrato de mantenimiento eléctrico se define por lo que incluye: qué instalaciones cubre, con qué frecuencia, qué se entrega en cada visita y cómo se responde ante una urgencia. Sin ese detalle, el contrato no se puede comparar ni auditar.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'El alcance debe enumerar tableros, líneas, transformadores y puesta a tierra, y también dejar claro qué queda afuera. Un contrato que dice “mantenimiento general” sin listar equipos deja la discusión para el momento de la falla.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué conviene que incluya:',
        items: [
          'Mantenimiento preventivo con frecuencia programada',
          'Inspección termográfica y mediciones eléctricas',
          'Verificación de protecciones y puesta a tierra',
          'Atención de urgencias con guardia 24 horas',
          'Informes técnicos para auditorías y seguros',
          'Repuestos y materiales eléctricos con asesoramiento',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Los informes son la parte que permite auditar el servicio: qué se midió, qué se encontró y qué se corrigió. Sin registro, el mantenimiento se vuelve una visita que nadie puede evaluar. Pedí el modelo de informe antes de firmar y verificá que incluya mediciones, hallazgos y prioridades.',
      },
      {
        tipo: 'parrafo',
        texto:
          'Las empresas que buscan un proveedor eléctrico con cobertura en zona norte y respuesta 24 horas pueden conocer nuestro plan para industrias o solicitar una propuesta a medida.',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer el plan de mantenimiento para industrias y empresas',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar una propuesta de mantenimiento',
      },
    ],
  },
  {
    slug: 'costo-instalacion-electrica-industrial',
    titulo: '¿Cuánto cuesta una instalación eléctrica industrial?',
    subtitulo:
      'El precio no se explica por los metros: se explica por las cargas, la documentación y el costo de detener la producción. Esto es lo que tenés que comparar.',
    fecha: '2026-11-10',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Qué define el costo de una instalación eléctrica industrial y cómo comparar presupuestos sin confundir alcance con precio: cargas, tableros, media tensión y documentación.',
    seoTitle: 'Cuánto Cuesta una Instalación Eléctrica Industrial',
    seoDescription:
      'Qué define el costo de una instalación eléctrica industrial: cargas, tableros, media tensión, documentación y tiempos de obra. Cómo comparar presupuestos.',
    keywords:
      'costo instalacion electrica industrial, precio instalacion industrial, cuanto cuesta instalacion electrica planta, presupuesto electrico industrial, instalacion electrica fabrica',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Una instalación industrial no se cotiza por punto como una vivienda. Se cotiza por alcance: potencia, cantidad de tableros, tipo de alimentación, documentación y el costo de trabajar sin detener la planta.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'Dos presupuestos pueden parecer iguales y no serlo. Si uno incluye relevamiento, planos, coordinación de protecciones, medición de puesta a tierra y protocolos, y el otro solo mano de obra y materiales, la diferencia de precio no es caro o barato: es distinto alcance.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué mueve el precio de una obra industrial:',
        items: [
          'Potencia y tipo de cargas: no cuesta lo mismo alimentar iluminación que motores con arranque directo o variadores',
          'Punto de suministro: baja tensión, transformador propio o media tensión en 13,2 kV o 33 kV',
          'Cantidad y complejidad de tableros: general, distribución, fuerza motriz, transferencia y control',
          'Conductores y canalizaciones: sección, recorrido, bandejas, cañerías y soportes',
          'Puesta a tierra y protecciones: jabalinas, conductores de protección y coordinación de curvas',
          'Documentación y habilitación: planos conformes a obra, protocolos y ensayos',
          'Logística y ventanas de corte: trabajar en marcha, de noche o con la planta detenida tiene otro costo',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'El error más caro es comparar el número final sin leer el alcance. Una instalación industrial que no queda documentada puede costar más después, cuando hay que habilitarla, renovar el seguro o explicar una falla.',
      },
      {
        tipo: 'listado',
        titulo: 'Cómo leer un presupuesto industrial:',
        items: [
          'Alcance por etapa y por sector de la planta',
          'Materiales con marca, modelo y sección',
          'Ensayos y mediciones incluidos',
          'Qué no incluye: obra civil, trámites o materiales aportados por el cliente',
          'Plazos y condiciones para coordinar cortes',
          'Documentación que se entrega al final',
          'Garantía y forma de pago',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'Si la planta está en marcha, el cronograma pesa tanto como el precio. Una obra que obliga a parar dos días puede ser más costosa que otra que se ejecuta en cuatro etapas sin detener la producción, aunque el presupuesto inicial sea más alto.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre costos industriales',
        items: [
          {
            pregunta: '¿Se puede presupuestar sin visitar la planta?',
            respuesta:
              'Se puede hacer una precalificación con planos, fotos y datos de carga, pero el presupuesto firme necesita un relevamiento. La potencia, el estado de los tableros y el acceso cambian el alcance.',
          },
          {
            pregunta: '¿Por qué dos electricistas cotizan tan distinto la misma obra?',
            respuesta:
              'Porque el alcance no es el mismo. Compará materiales, ensayos, documentación, plazos y condiciones de corte. El precio sin alcance no sirve para decidir.',
          },
          {
            pregunta: '¿Una instalación industrial incluye media tensión?',
            respuesta:
              'Solo si el proyecto la requiere. La mayoría de las obras se resuelven en baja tensión; cuando la potencia o la distancia lo exigen, se suma transformador, celdas y línea de media tensión.',
          },
          {
            pregunta: '¿Cómo se paga una obra industrial?',
            respuesta:
              'Lo habitual es un anticipo de materiales y pagos contra avance por etapas. En obras grandes también se separa la ingeniería, el montaje y la puesta en marcha.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Conocer el servicio de instalaciones eléctricas industriales',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Ver soluciones para plantas y establecimientos',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar un presupuesto para mi planta',
      },
    ],
    pendientes: [
      'Definir si se publican rangos de referencia por tipo de obra industrial',
      'Confirmar qué incluye la garantía de obra en contratos industriales',
    ],
  },
  {
    slug: 'puesta-en-marcha-media-tension-planta',
    titulo: 'Puesta en marcha de media tensión: checklist para habilitar una planta',
    subtitulo:
      'La obra termina cuando la instalación queda energizada, medida y documentada. Estos son los controles que no se pueden saltear.',
    fecha: '2026-11-06',
    tipo: 'consejo',
    categoria: 'Técnico',
    destacado: false,
    extracto:
      'Checklist de puesta en marcha de una instalación de media tensión: inspección, ensayos, protecciones, coordinación con la distribuidora y documentación.',
    seoTitle: 'Puesta en Marcha de Media Tensión en una Planta',
    seoDescription:
      'Qué controlar antes de energizar media tensión: inspección, ensayos, protecciones, puesta a tierra y documentación para habilitar la planta.',
    keywords:
      'puesta en marcha media tension, habilitacion media tension, ensayos subestacion, energizacion planta, checklist media tension, subestacion transformadora',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'En media tensión, la puesta en marcha no es dar la llave: es una secuencia de verificaciones que empieza antes de energizar y termina con la instalación documentada. Saltear un paso puede dejar una planta habilitada en apariencia y frágil en la práctica.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'La puesta en marcha se prepara desde el proyecto. Si las protecciones no están coordinadas, si la puesta a tierra no se midió o si los planos no reflejan lo construido, la energización expone el problema en el peor momento.',
      },
      {
        tipo: 'listado',
        titulo: 'Controles antes de energizar:',
        items: [
          'Inspección visual de celdas, transformador, tableros y canalizaciones',
          'Torque de conexiones y verificación de puntos de ajuste',
          'Continuidad de conductores de protección y de la puesta a tierra',
          'Resistencia de aislación de líneas y equipos',
          'Relación de transformación y grupo de conexión del transformador',
          'Ajuste y prueba de protecciones, enclavamientos y señalización',
          'Verificación de que los planos y el esquema unifilar coinciden con la obra',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Ensayos que dejan respaldo:',
        items: [
          'Resistencia de aislación y rigidez dieléctrica según el equipo',
          'Resistencia de contactos de interruptores y seccionadores',
          'Medición de puesta a tierra y continuidad de masas',
          'Prueba funcional de protecciones y transferencias',
          'Registro de tensiones, corrientes y secuencia de fases',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'La coordinación con la distribuidora es parte del trabajo, no un trámite aparte. Los cortes, la conexión definitiva y la inspección tienen fechas que se reservan con anticipación. Si la documentación no está lista, la planta queda energizada pero no habilitada.',
      },
      {
        tipo: 'listado',
        titulo: 'Documentación de entrega:',
        items: [
          'Planos conformes a obra y esquema unifilar actualizado',
          'Protocolos de medición y ensayos firmados',
          'Ajustes de protecciones y registro de pruebas',
          'Manual de operación y recomendaciones de mantenimiento',
          'Informe de puesta en marcha con hallazgos y pendientes',
        ],
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre puesta en marcha',
        items: [
          {
            pregunta: '¿Quién puede energizar una instalación de media tensión?',
            respuesta:
              'La energización la coordina personal habilitado, junto con la distribuidora cuando corresponde. No es una tarea que se delegue a quien no esté capacitado para operar media tensión.',
          },
          {
            pregunta: '¿Cuánto dura la puesta en marcha?',
            respuesta:
              'Depende del tamaño de la instalación y de los ensayos. Una subestación pequeña puede resolverse en una jornada; una planta con varias celdas y transformadores requiere más tiempo y coordinación.',
          },
          {
            pregunta: '¿Se puede hacer con la planta en marcha?',
            respuesta:
              'La puesta en marcha de un sector nuevo puede convivir con la producción si se planifican los cortes y se separan las barras. La energización inicial siempre requiere condiciones controladas.',
          },
          {
            pregunta: '¿Qué pasa si falta documentación?',
            respuesta:
              'La instalación puede funcionar, pero queda expuesta en una auditoría, un siniestro o una habilitación. La documentación se arma durante la obra; reconstruirla después cuesta más.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/servicios/media-tension',
        texto: 'Conocer el servicio de media tensión',
      },
      {
        tipo: 'enlace',
        url: '/servicios/transformadores',
        texto: 'Ver el servicio de transformadores',
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Ver soluciones eléctricas para industrias',
      },
    ],
    pendientes: [
      'Definir si publican el modelo de protocolo de puesta en marcha',
      'Confirmar plazos típicos de habilitación según la distribuidora',
    ],
  },
  {
    slug: 'checklist-mantenimiento-electrico-industrial',
    titulo: 'Checklist de mantenimiento eléctrico preventivo industrial',
    subtitulo:
      'Qué revisar, cada cuánto y cómo dejar registro. Un plan que se pueda ejecutar y auditar, no una lista de deseos.',
    fecha: '2026-10-28',
    tipo: 'consejo',
    categoria: 'Energía',
    destacado: false,
    extracto:
      'Checklist de mantenimiento eléctrico preventivo para plantas: tareas mensuales, trimestrales y anuales, qué registrar y cuándo pasar a correctivo.',
    seoTitle: 'Checklist de Mantenimiento Eléctrico Industrial',
    seoDescription:
      'Checklist de mantenimiento eléctrico industrial: tareas mensuales, trimestrales y anuales, termografía, torque, protecciones y documentación.',
    keywords:
      'checklist mantenimiento electrico industrial, mantenimiento preventivo planta, termografia tableros, plan mantenimiento electrico, torque conexiones',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Un plan de mantenimiento eléctrico sirve cuando se puede ejecutar y auditar. No es una lista de tareas sueltas: es una rutina con frecuencia, responsable y registro para cada intervención.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'En una planta, el mantenimiento preventivo compite con la producción. Por eso el plan tiene que ser corto, priorizado por criticidad y compatible con las ventanas de corte. Si exige parar todo cada mes, no se cumple.',
      },
      {
        tipo: 'listado',
        titulo: 'Cada mes:',
        items: [
          'Inspección visual de tableros: olores, ruidos, decoloración y signos de calentamiento',
          'Limpieza de rejillas y ventilación de tableros y equipos',
          'Verificación de lámparas de señalización y alarmas',
          'Control de temperatura y corriente en los circuitos más cargados',
          'Revisión del estado de bancos de baterías y equipos de respaldo',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Cada trimestre:',
        items: [
          'Termografía de tableros, uniones y equipos críticos',
          'Torque de conexiones en barras y bornes',
          'Medición de tensión, corriente y desbalance entre fases',
          'Prueba de protecciones diferenciales y verificación de curvas',
          'Revisión de la transferencia automática y del grupo electrógeno',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Cada año:',
        items: [
          'Medición de puesta a tierra y continuidad de masas',
          'Ensayo de aislación de líneas y equipos principales',
          'Mantenimiento del transformador según su tipo y carga',
          'Actualización de planos, esquema unifilar y ajustes de protecciones',
          'Informe anual con hallazgos, criticidad y plan de inversión',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'El registro es la mitad del valor. Una planilla con fecha, sector, medición, hallazgo y acción permite comparar la evolución, justificar una reparación y demostrar ante una auditoría que el mantenimiento se hizo.',
      },
      {
        tipo: 'listado',
        titulo: 'Cuándo pasar a correctivo sin esperar la próxima visita:',
        items: [
          'Olor a quemado, chispas o decoloración en un tablero',
          'Protección que dispara sin causa aparente y vuelve a disparar',
          'Aumento sostenido de temperatura o corriente en un circuito',
          'Ruido anormal en transformador, contactores o motores',
          'Puesta a tierra con valores fuera de rango',
        ],
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes sobre mantenimiento industrial',
        items: [
          {
            pregunta: '¿Cada cuánto se hace mantenimiento en una planta?',
            respuesta:
              'Como referencia, inspección mensual, termografía y torque trimestral, y ensayos anuales. Plantas con procesos críticos o turnos continuos suelen acortar la frecuencia.',
          },
          {
            pregunta: '¿Se puede hacer sin parar la producción?',
            respuesta:
              'La mayor parte sí. Los trabajos que requieren corte se planifican por sectores y se coordinan con producción. La termografía y las mediciones se hacen en marcha.',
          },
          {
            pregunta: '¿Qué documentación genera el mantenimiento?',
            respuesta:
              'Planillas de medición, informes termográficos, registro de protecciones y un informe con hallazgos priorizados. Es lo que se presenta en auditorías y seguros.',
          },
          {
            pregunta: '¿Conviene contratar un plan anual?',
            respuesta:
              'Si la planta tiene cargas críticas, sí. Un plan anual ordena las visitas, compara mediciones y evita que el mantenimiento dependa de que alguien se acuerde.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer el plan de mantenimiento para industrias',
      },
      {
        tipo: 'enlace',
        url: '/servicios/instalaciones-electricas',
        texto: 'Ver el servicio de instalaciones eléctricas',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar una propuesta de mantenimiento',
      },
    ],
    pendientes: [
      'Definir si publican la planilla de mantenimiento como descarga',
      'Confirmar la frecuencia real que ofrecen en contratos anuales',
    ],
  },
  {
    slug: 'elegir-electricista-industrial-zona-norte',
    titulo: 'Cómo elegir un electricista industrial en Zona Norte',
    subtitulo:
      'No se elige por precio por hora ni por cantidad de años: se elige por capacidad de ejecutar, documentar y responder en una planta en marcha.',
    fecha: '2026-10-20',
    tipo: 'consejo',
    categoria: 'Profesionalismo',
    destacado: false,
    extracto:
      'Criterios para elegir un electricista industrial en Zona Norte: experiencia en media tensión, seguridad, documentación, logística y respaldo técnico.',
    seoTitle: 'Cómo Elegir un Electricista Industrial en Zona Norte',
    seoDescription:
      'Cómo elegir un electricista industrial en Zona Norte: experiencia en media tensión, seguridad, documentación, logística y capacidad de respuesta.',
    keywords:
      'electricista industrial zona norte, elegir electricista industrial, proveedor electrico industrial, electricista para planta, media tension zona norte',
    contenido: [
      {
        tipo: 'parrafo',
        texto:
          'Un electricista industrial no se elige por el precio de la hora. Se elige por la capacidad de ejecutar una obra, documentarla y responder cuando la planta no puede detenerse.',
        fuerte: true,
      },
      {
        tipo: 'parrafo',
        texto:
          'La diferencia entre un instalador domiciliario y uno industrial no es solo la escala. Cambian las cargas, las protecciones, la media tensión, los procedimientos de seguridad y la documentación que hay que entregar.',
      },
      {
        tipo: 'listado',
        titulo: 'Qué mirar antes de contratar:',
        items: [
          'Experiencia verificable en plantas, tableros de fuerza motriz y media tensión',
          'Personal habilitado y procedimientos de bloqueo y puesta a tierra',
          'Capacidad de relevar, proyectar y ejecutar, no solo de conectar',
          'Documentación: planos, protocolos de medición y ensayos',
          'Logística para trabajar en parques industriales y coordinar accesos',
          'Respaldo para responder urgencias sin improvisar',
          'Seguros y condiciones claras de responsabilidad',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Preguntas que conviene hacer:',
        items: [
          '¿Quién va a ejecutar la obra y con qué supervisión?',
          '¿Qué documentación entregan al final?',
          '¿Cómo coordinan los cortes con producción?',
          '¿Qué alcance tiene la garantía y qué cubre?',
          '¿Pueden trabajar en marcha o solo con la planta detenida?',
          '¿Cómo se cotiza la movilización y el trabajo fuera de la zona norte?',
        ],
      },
      {
        tipo: 'listado',
        titulo: 'Señales de alerta:',
        items: [
          'Presupuesto sin alcance, sin materiales y sin plazos',
          'Promesa de fechas sin relevamiento previo',
          'No piden planos ni mediciones de la instalación existente',
          'No mencionan puesta a tierra, protecciones ni ensayos',
          'No tienen procedimiento de seguridad para trabajar en planta',
          'Confunden precio por punto con obra industrial',
        ],
      },
      {
        tipo: 'parrafo',
        texto:
          'En Zona Norte, la cercanía importa. Una base en Matheu permite llegar a Escobar, Garín, Pilar, Campana, Zárate, Tigre y San Fernando sin depender de un viaje largo. Para parques industriales, además, hay que conocer los accesos, los permisos y los horarios de cada planta.',
      },
      {
        tipo: 'faq',
        titulo: 'Preguntas frecuentes para elegir proveedor',
        items: [
          {
            pregunta: '¿Qué diferencia hay entre un electricista domiciliario y uno industrial?',
            respuesta:
              'El industrial trabaja con potencias mayores, tableros de fuerza motriz, media tensión y documentación técnica. También necesita procedimientos de seguridad y coordinación con producción.',
          },
          {
            pregunta: '¿Conviene contratar por hora o por obra?',
            respuesta:
              'Para una obra industrial conviene un presupuesto por alcance, con etapas y materiales. El precio por hora sirve para tareas puntuales, no para planificar una planta.',
          },
          {
            pregunta: '¿Qué documentación debería entregar?',
            respuesta:
              'Planos conformes a obra, esquema unifilar, protocolos de medición, resultados de puesta a tierra e informe de puesta en marcha. Si no hay documentación, la obra queda incompleta.',
          },
          {
            pregunta: '¿Atienden urgencias en plantas?',
            respuesta:
              'Sí, con guardia para la zona norte. La urgencia se atiende con el protocolo de la planta y, después, se documenta la causa y la corrección para que no se repita.',
          },
        ],
      },
      {
        tipo: 'enlace',
        url: '/industria',
        texto: 'Conocer las soluciones eléctricas para industrias',
      },
      {
        tipo: 'enlace',
        url: '/electricista-zona-norte',
        texto: 'Ver la cobertura en Zona Norte',
      },
      {
        tipo: 'enlace',
        url: '/presupuesto',
        texto: 'Solicitar una evaluación técnica',
      },
    ],
    pendientes: [
      'Confirmar si publican seguros y alcance de garantía en la web',
      'Definir si se agrega una sección de preguntas al proveedor',
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);
