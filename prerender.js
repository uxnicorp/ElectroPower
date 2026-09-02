import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, 'dist');
const SITE = 'https://www.electropowerok.com.ar';
const OG_IMAGE = `${SITE}/og-image.jpg`;
const OG_IMAGE_ALT =
  'ElectroPower | Electricistas en Escobar y Zona Norte de Buenos Aires';

const AREA_SERVED = [
  'Matheu',
  'Belén de Escobar',
  'Garín',
  'Ingeniero Maschwitz',
  'Loma Verde',
  'Maquinista Savio',
  'Escobar',
  'Pilar',
  'Tigre',
  'San Fernando',
  'San Isidro',
  'Vicente López',
  'Ciudad Autónoma de Buenos Aires',
];

const LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  '@id': `${SITE}/#negocio`,
  name: 'ElectroPower',
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  image: OG_IMAGE,
  description:
    'Servicios eléctricos, climatización y construcción en Escobar y Zona Norte de Buenos Aires. Urgencias eléctricas 24 hs, instalaciones, tableros y mantenimiento.',
  telephone: '+5491163521258',
  email: 'electropowerconstrucciones@gmail.com',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hipólito Yrigoyen 450',
    addressLocality: 'Matheu',
    addressRegion: 'Buenos Aires',
    postalCode: 'B1627',
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -34.34735305866982,
    longitude: -58.79170486551942,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '13:00',
    },
  ],
  areaServed: AREA_SERVED,
  sameAs: [
    'https://www.facebook.com/profile.php?id=100057360523053',
    'https://www.instagram.com/electropowerok',
  ],
};

const SERVICES = [
  {
    name: 'Instalaciones Eléctricas',
    description:
      'Instalaciones eléctricas de alta, media y baja tensión, tableros eléctricos, pilares para medidores, puesta a tierra, iluminación y reparaciones eléctricas.',
  },
  {
    name: 'Climatización y Refrigeración',
    description:
      'Instalación, mantenimiento y reparación de aires acondicionados split, multisplit, de ventana y sistemas de refrigeración industrial.',
  },
  {
    name: 'Venta de Materiales Eléctricos',
    description:
      'Comercialización de cables, térmicas, disyuntores, contactores y accesorios eléctricos de primeras marcas con asesoramiento técnico.',
  },
  {
    name: 'Construcción y Refacciones',
    description:
      'Remodelación, ampliaciones y obras civiles con instalaciones eléctricas integradas, iluminación arquitectónica y construcciones en seco.',
  },
  {
    name: 'Transformadores',
    description:
      'Instalación y mantenimiento de transformadores monofásicos y trifásicos, pruebas de rigidez dieléctrica y proyectos de media tensión.',
  },
  {
    name: 'Media Tensión',
    description:
      'Tendido de líneas de media tensión en 13,2 kV y 33 kV, subestaciones transformadoras, mediciones eléctricas e inspecciones termográficas.',
  },
].map((s) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  serviceType: s.name,
  provider: { '@id': `${SITE}/#negocio` },
  areaServed: AREA_SERVED,
}));

const breadcrumbs = (path, name) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
  ],
});

const ROUTES = {
  '/': {
    title: 'ElectroPower | Electricista en Buenos Aires | Servicios Eléctricos',
    description:
      'Electricistas en Escobar y Zona Norte de Buenos Aires. Urgencias eléctricas 24 hs, instalaciones eléctricas, tableros y climatización. Presupuesto sin cargo.',
    keywords:
      'electricista en buenos aires, electricista zona norte, electricista escobar, urgencias eléctricas 24 hs, instalaciones eléctricas, tableros eléctricos, reparaciones eléctricas, climatización, electro power',
    schemas: [LOCAL_BUSINESS],
  },
  '/servicios': {
    title: 'Servicios Eléctricos | Electricista en Buenos Aires y Zona Norte',
    description:
      'Instalaciones eléctricas domiciliarias, comerciales e industriales en Buenos Aires. Tableros eléctricos, media tensión, transformadores, climatización y urgencias 24 hs.',
    keywords:
      'servicios eléctricos buenos aires, instalaciones eléctricas, tableros eléctricos, media tensión, transformadores, climatización, reparación eléctrica, urgencias eléctricas 24 hs',
    schemas: [LOCAL_BUSINESS, ...SERVICES, breadcrumbs('/servicios', 'Servicios')],
  },
  '/nosotros': {
    title: 'ElectroPower | Electricistas en Escobar y Zona Norte',
    description:
      'Conocé ElectroPower: más de 6 años brindando servicios eléctricos, climatización y construcción en Escobar, Zona Norte y proyectos industriales en todo el país.',
    keywords:
      'empresa eléctrica escobar, electricistas zona norte, electro power, empresa de electricidad buenos aires',
    schemas: [LOCAL_BUSINESS, breadcrumbs('/nosotros', 'Nosotros')],
  },
  '/noticias': {
    title: 'ElectroPower + Grupo Galán | Grupos Electrógenos 7 a 500 kVA',
    description:
      'Alianza estratégica entre ElectroPower y Grupo Galán: venta, alquiler, instalación y servicio integral de grupos electrógenos de 7 a 500 kVA en Argentina.',
    keywords:
      'grupos electrógenos, grupo electrógeno 7 kva, grupo electrógeno 16 kva, alquiler grupos electrógenos, grupo galán, electropower',
    schemas: [LOCAL_BUSINESS, breadcrumbs('/noticias', 'Noticias')],
  },
  '/terminos': {
    title: 'Términos de Servicio y Política de Privacidad | ElectroPower',
    description: 'Términos de servicio y política de privacidad de ElectroPower.',
    keywords: 'términos y condiciones, política de privacidad, electropower',
    robots: 'noindex, follow',
    schemas: [],
  },
  '/404': {
    title: 'Página no encontrada | ElectroPower',
    description: 'La página que buscás no existe. Volvé al inicio de ElectroPower.',
    keywords: 'error 404, electropower',
    robots: 'noindex, follow',
    schemas: [],
  },
};

const escapeJsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

const buildHeadInjections = (path, route) => {
  const url = `${SITE}${path === '/' ? '/' : path}`;
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${route.robots || 'index, follow'}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ElectroPower" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta property="og:title" content="${route.title}" />`,
    `<meta property="og:description" content="${route.description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:alt" content="${OG_IMAGE_ALT}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${route.title}" />`,
    `<meta name="twitter:description" content="${route.description}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...route.schemas.map(
      (schema) => `<script type="application/ld+json">${escapeJsonLd(schema)}</script>`
    ),
  ];

  if (path === '/') {
    const assets = readdirSync(join(DIST, 'assets'));
    const desktop = assets.find((f) => /^fondohero-.*\.webp$/.test(f));
    const mobile = assets.find((f) => /^fondoheroalt-.*\.webp$/.test(f));
    if (desktop) {
      tags.unshift(
        `<link rel="preload" as="image" href="/assets/${desktop}" media="(min-width: 969px)" fetchpriority="high" />`
      );
    }
    if (mobile) {
      tags.unshift(
        `<link rel="preload" as="image" href="/assets/${mobile}" media="(max-width: 968px)" />`
      );
    }
  }

  return `    ${tags.join('\n    ')}\n`;
};

const template = readFileSync(join(DIST, 'index.html'), 'utf-8');
const { render } = await import(
  pathToFileURL(join(DIST, 'server', 'entry-server.js')).href
);

for (const [path, route] of Object.entries(ROUTES)) {
  const appHtml = render(path).replace(
    /<link rel="preload" as="image" href="[^"]*"\/?>/g,
    ''
  );

  let html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  html = html.replace(/<title>.*<\/title>/, `<title>${route.title}</title>`);
  html = html.replace(
    /(<meta name="description" content=").*("\/>)/,
    `$1${route.description}$2`
  );
  html = html.replace(
    /(<meta name="keywords" content=").*(")/,
    `$1${route.keywords}$2`
  );
  html = html.replace('</head>', `${buildHeadInjections(path, route)}  </head>`);

  if (path === '/404') {
    writeFileSync(join(DIST, '404.html'), html);
  }

  const outPath =
    path === '/' ? join(DIST, 'index.html') : join(DIST, path.slice(1), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log(`Prerenderizado: ${path} -> ${outPath.replace(__dirname, '.')}`);
}

console.log('\nPrerender completado.');
