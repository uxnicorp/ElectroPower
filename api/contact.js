/* global process */

// Función serverless de Vercel: recibe el formulario de presupuesto/contacto
// y envía la consulta por email usando Resend.
//
// Variables de entorno necesarias (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  -> API key de Resend
//   RESEND_FROM     -> remitente verificado, ej: "ElectroPower <consultas@electropowerok.com.ar>"
//   CONTACT_TO      -> casilla que recibe las consultas (opcional)

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO = 'electropowerconstrucciones@gmail.com';
const DEFAULT_FROM = 'ElectroPower <consultas@electropowerok.com.ar>';
const MAX_BODY_BYTES = 20000;

// Rate limit básico en memoria. En serverless es best-effort: frena ráfagas
// simples, no ataques distribuidos.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 20;
const rateHits = new Map();

const clean = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

// Conserva los saltos de línea de la descripción (el resto de los campos va en una línea).
const cleanMultiline = (value, max) =>
  String(value ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n')
    .slice(0, max);

const oneLine = (value, max) => clean(value, max).replace(/[\r\n]+/g, ' ');

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char]
  );

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const getIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
};

const isRateLimited = (ip) => {
  const now = Date.now();
  const entry = rateHits.get(ip);

  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    rateHits.set(ip, { start: now, count: 1 });
    return false;
  }

  entry.count += 1;
  if (rateHits.size > 5000) rateHits.clear();
  return entry.count > RATE_MAX;
};

const buildRows = ({ nombre, email, telefono, tipo, zona, trabajo, plazo, descripcion, origen }) =>
  [
    ['Origen', origen],
    ['Nombre', nombre],
    ['Email', email],
    ['Teléfono', telefono],
    ['Tipo de proyecto', tipo],
    ['Zona', zona],
    ['Trabajo', trabajo],
    ['Plazo', plazo],
    ['Contexto', descripcion],
  ].filter(([, value]) => value);

const buildText = (rows) =>
  ['Nueva consulta desde el sitio web de ElectroPower', '', ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n');

const buildHtml = (rows) => {
  const cells = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #e8edf3;color:#5a6b7c;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(
          label
        )}</td><td style="padding:10px 14px;border-bottom:1px solid #e8edf3;color:#1c2b3a;font-size:14px">${escapeHtml(
          value
        ).replace(/\n/g, '<br />')}</td></tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:640px;margin:0 auto;padding:24px 16px">
      <div style="background:#003b6b;border-radius:14px 14px 0 0;padding:22px 24px;color:#ffffff">
        <h1 style="margin:0;font-size:20px;color:#ffffff">Nueva consulta desde el sitio web</h1>
        <p style="margin:6px 0 0;font-size:13px;color:#e6f0f8">
          ElectroPower · <a href="https://www.electropowerok.com.ar" style="color:#ffffff;text-decoration:underline">electropowerok.com.ar</a>
        </p>
      </div>
      <div style="background:#ffffff;border:1px solid #e2e9f1;border-top:0;border-radius:0 0 14px 14px;padding:8px 10px">
        <table role="presentation" style="width:100%;border-collapse:collapse">${cells}</table>
      </div>
      <p style="margin:16px 4px 0;font-size:12px;color:#7a8794">
        Respondé este email para contestarle directamente a la persona.
      </p>
    </div>
  </body>
</html>`;
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido.' });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ ok: false, error: 'Solicitud inválida.' });
  }

  if (JSON.stringify(body).length > MAX_BODY_BYTES) {
    return res.status(413).json({ ok: false, error: 'La consulta es demasiado extensa.' });
  }

  // Honeypot: si viene completo no descartamos la consulta, porque un gestor
  // de contraseñas puede llenarlo. La enviamos marcada como posible spam.
  const honeypotValue = clean(body._gotcha, 200);
  const possibleSpam = honeypotValue.length > 0;
  if (possibleSpam) {
    console.warn('contact: honeypot completo, se envía marcado como posible spam (len', honeypotValue.length + ')');
  }

  if (isRateLimited(getIp(req))) {
    console.warn('contact: rate limit alcanzado');
    return res.status(429).json({
      ok: false,
      error: 'Recibimos varias consultas seguidas. Esperá unos minutos y volvé a intentar.',
    });
  }

  const nombre = clean(body.nombre, 120);
  const email = clean(body.email, 160);
  const telefono = clean(body.telefono, 40);
  const tipo = oneLine(body.tipo_proyecto, 80);
  const zona = oneLine(body.zona, 120);
  const trabajo = oneLine(body.trabajo, 160);
  const plazo = oneLine(body.plazo, 80);
  const descripcion = cleanMultiline(body.descripcion, 2500);
  const origen = oneLine(body.origen, 80) || 'Formulario de presupuesto';

  if (nombre.length < 2) {
    return res.status(400).json({ ok: false, error: 'Ingresá tu nombre.' });
  }
  if (!isEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Ingresá un email válido.' });
  }
  if (telefono.length < 6) {
    return res.status(400).json({ ok: false, error: 'Ingresá tu teléfono.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('contact: falta RESEND_API_KEY');
    return res.status(503).json({
      ok: false,
      error: 'El envío por email no está disponible en este momento.',
    });
  }

  const to = process.env.CONTACT_TO || DEFAULT_TO;
  const from = process.env.RESEND_FROM || DEFAULT_FROM;
  const rows = buildRows({ nombre, email, telefono, tipo, zona, trabajo, plazo, descripcion, origen });
  if (possibleSpam) {
    rows.unshift(['Alerta', 'El campo trampa vino completo. Revisar posible spam.']);
  }
  const subject = `${possibleSpam ? '[posible spam] ' : ''}Consulta web: ${
    tipo || 'Proyecto'
  } en ${zona || 'zona a confirmar'} — ${nombre}`;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text: buildText(rows),
        html: buildHtml(rows),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('contact: Resend respondió', response.status, detail.slice(0, 500));
      return res.status(502).json({
        ok: false,
        error: 'Hubo un problema al enviar la consulta.',
      });
    }

    // El id permite ubicar el envío en Resend > Emails y confirmar la cuenta.
    const result = await response.json().catch(() => ({}));
    console.log('contact: Resend aceptó', result.id || '(sin id)', '| from:', from, '| to:', to);

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('contact: error de red con Resend', error);
    return res.status(502).json({
      ok: false,
      error: 'Hubo un problema al enviar la consulta.',
    });
  }
}
