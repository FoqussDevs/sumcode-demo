// POST /.netlify/functions/book
// Takes a booking from the website's Book page and emails the visitor a
// confirmation through Resend. The studio's desk gets a copy.
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const { name, email, klass, plan } = await req.json().catch(() => ({}));
  if (!name || !email || !klass) return new Response('Name, email and class are required', { status: 400 });

  await resend.emails.send({
    from: 'Lotus Yoga Studio <hello@lotus-yoga.example>',
    to: [email],
    bcc: [process.env.STUDIO_DESK_EMAIL],
    subject: `You're booked in: ${klass}`,
    text: `Hi ${name},\n\nWe have saved you a mat for ${klass} (${plan}).\nArrive ten minutes early and bring water.\n\nLotus Yoga Studio`,
  });

  return Response.json({ booked: true });
};
