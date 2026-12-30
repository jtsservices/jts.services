const recipient = 'services.jts@gmail.com';
const sender = 'quotes@forms.jts.services';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fieldLimits = {
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 40,
  description: 3000,
};

function allowedOrigin(origin) {
  return origin === 'https://jts.services' ||
    origin === 'https://www.jts.services' ||
    origin === 'https://jts-services-draft.pages.dev' ||
    /^https:\/\/[0-9a-f]{8}\.jts-services-draft\.pages\.dev$/.test(origin ?? '');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (new URL(request.url).pathname !== '/quote' || !allowedOrigin(origin)) {
      return new Response('Not found', { status: 404 });
    }

    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    const reply = (status, message) => Response.json({ message }, { status, headers });

    if (request.method !== 'POST') return reply(405, 'Please submit the form using POST.');

    const contentType = request.headers.get('Content-Type') ?? '';
    if (!contentType.startsWith('application/x-www-form-urlencoded')) {
      return reply(415, 'Please use the quote form on the JTS website.');
    }

    const length = Number(request.headers.get('Content-Length'));
    if (length > 40000) return reply(413, 'Please shorten your request.');

    try {
      const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
      const { success } = await env.QUOTE_RATE_LIMIT.limit({ key: ip });
      if (!success) return reply(429, 'Too many attempts. Please try again in a minute.');

      const body = await request.text();
      if (body.length > 40000) return reply(413, 'Please shorten your request.');
      const submitted = new URLSearchParams(body);
      if (submitted.get('website')) return reply(400, 'Unable to submit this request.');

      const fields = {};
      for (const [name, limit] of Object.entries(fieldLimits)) {
        const value = (submitted.get(name) ?? '').trim();
        if (value.length > limit || (!value && name !== 'phone')) {
          return reply(400, 'Please check the required fields and shorten long entries.');
        }
        fields[name] = value;
      }

      if (!emailPattern.test(fields.email)) return reply(400, 'Please enter a valid email address.');

      const timestamp = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        dateStyle: 'medium',
        timeStyle: 'long',
      }).format(new Date());

      await env.QUOTE_EMAIL.send({
        to: recipient,
        from: { name: 'JTS Services website', email: sender },
        replyTo: fields.email,
        subject: 'New JTS Services quote request',
        text: [
          `Submitted: ${timestamp}`,
          `First name: ${fields.firstName}`,
          `Last name: ${fields.lastName}`,
          `Email: ${fields.email}`,
          `Phone: ${fields.phone || 'Not provided'}`,
          '',
          'How can we help you?',
          fields.description,
        ].join('\n'),
      });

      return reply(200, 'Thanks! JTS received your quote request.');
    } catch (error) {
      console.error('Quote delivery failed', error?.code ?? error?.name ?? 'unknown');
      return reply(503, 'We couldn’t send your request. Please try again or call 479-263-4706.');
    }
  },
};
