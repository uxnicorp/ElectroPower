// Auditoría SEO del build: recorre dist/*.html y reporta problemas reales.
//
// Uso: npm run build && npm run audit:seo
//
// Excepciones intencionales que el script NO marca como error:
// - Archivos google*.html: verificación de Search Console, no son páginas.
// - lang="es-AR" (o cualquier locale es-*): es un valor válido y recomendado.
// - Duplicados entre páginas noindex (404.html y 404/index.html): son la misma
//   página servida en dos rutas para el fallback del hosting.
import { readFileSync, readdirSync, statSync } from 'fs';
import { basename, join } from 'path';

const root = 'dist';
const files = [];
const walk = (dir) => {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
};
walk(root);

const isVerificationFile = (file) => /^google[0-9a-z]+\.html$/i.test(basename(file));

const rows = [];
const problems = [];
const seenTitle = new Map();
const seenDesc = new Map();
const seenCanonical = new Map();

for (const file of files) {
  if (isVerificationFile(file)) continue;

  const h = readFileSync(file, 'utf8');
  const get = (re) => (h.match(re) || [])[1] || '';
  const title = get(/<title>([\s\S]*?)<\/title>/i).trim();
  const desc =
    get(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) ||
    get(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
  const canonical = get(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
  const lang = get(/<html[^>]+lang="([^"]*)"/i);
  const h1s = (h.match(/<h1[\s>]/gi) || []).length;
  const ogTitle = get(/<meta[^>]+property="og:title"[^>]+content="([^"]*)"/i);
  const ogImage = get(/<meta[^>]+property="og:image"[^>]+content="([^"]*)"/i);
  const robots = get(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i);
  const noindex = /noindex/i.test(robots);

  let jsonLdCount = 0;
  let jsonLdErrors = 0;
  const ldRe = /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRe.exec(h))) {
    jsonLdCount++;
    try {
      JSON.parse(m[1]);
    } catch {
      jsonLdErrors++;
    }
  }

  const imgsNoAlt = (h.match(/<img\b(?![^>]*\balt=)[^>]*>/gi) || []).length;
  const blankNoRel = (h.match(/<a\b[^>]*target="_blank"(?![^>]*rel=)[^>]*>/gi) || []).length;

  rows.push({
    file,
    title,
    desc,
    canonical,
    lang,
    h1s,
    ogTitle,
    ogImage,
    robots,
    noindex,
    jsonLdCount,
    jsonLdErrors,
    imgsNoAlt,
    blankNoRel,
  });

  if (!title) problems.push(`${file}: sin title`);
  if (title.length > 60) problems.push(`${file}: title ${title.length} chars`);
  if (!desc) problems.push(`${file}: sin meta description`);
  if (desc.length > 160) problems.push(`${file}: description ${desc.length} chars`);
  if (!canonical) problems.push(`${file}: sin canonical`);
  if (!/^es(-|$)/i.test(lang)) problems.push(`${file}: lang="${lang}"`);
  if (h1s !== 1) problems.push(`${file}: ${h1s} h1`);
  if (jsonLdErrors) problems.push(`${file}: ${jsonLdErrors} JSON-LD invalido`);
  if (imgsNoAlt) problems.push(`${file}: ${imgsNoAlt} img sin alt`);
  if (blankNoRel) problems.push(`${file}: ${blankNoRel} target=_blank sin rel`);

  if (title) seenTitle.set(title, [...(seenTitle.get(title) || []), file]);
  if (desc) seenDesc.set(desc, [...(seenDesc.get(desc) || []), file]);
  if (canonical) seenCanonical.set(canonical, [...(seenCanonical.get(canonical) || []), file]);
}

// Los duplicados solo son problema si al menos una de las páginas es indexable.
const allNoindex = (paths) =>
  paths.every((p) => rows.find((r) => r.file === p)?.noindex);

const reportDuplicates = (label, map) => {
  for (const [k, v] of map) {
    if (v.length > 1 && !allNoindex(v)) {
      problems.push(
        `${label} duplicado (${v.length}): ${k.slice(0, 80)} -> ${v.join(', ')}`
      );
    }
  }
};

reportDuplicates('title', seenTitle);
reportDuplicates('description', seenDesc);
reportDuplicates('canonical', seenCanonical);

console.log(
  'HTML:',
  files.length,
  '| ignorados (verificación Google):',
  files.filter(isVerificationFile).length
);
console.log(
  'Titles:',
  seenTitle.size,
  '| Descriptions unicas:',
  seenDesc.size,
  '| Canonicals unicos:',
  seenCanonical.size
);
console.log(
  'Sin og:title:',
  rows.filter((r) => !r.ogTitle).length,
  '| Sin og:image:',
  rows.filter((r) => !r.ogImage).length
);
console.log(
  'JSON-LD total:',
  rows.reduce((n, r) => n + r.jsonLdCount, 0),
  '| errores:',
  rows.reduce((n, r) => n + r.jsonLdErrors, 0)
);
console.log('\nPROBLEMAS (' + problems.length + '):');
for (const p of problems) console.log('-', p);
