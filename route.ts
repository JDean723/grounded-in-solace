import { NextResponse } from 'next/server';

type Payload = Record<string, unknown> & { email?: string; form?: string };

export async function POST(req: Request) {
  let data: Payload = {};
  try {
    data = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request.' }, { status: 400 });
  }

  const email = String(data.email ?? '').trim();
  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, error: 'A valid email is required.' }, { status: 422 });
  }

  const formName = String(data.form ?? 'inquiry');
  const formspree = process.env.FORMSPREE_FORM_ID;

  try {
    if (formspree) {
      // Easiest connect: create a form at formspree.io and set FORMSPREE_FORM_ID in Vercel.
      const r = await fetch(`https://formspree.io/f/${formspree}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Grounded in Solace, ${formName}` }),
      });
      if (!r.ok) return NextResponse.json({ ok: false, error: 'Could not send right now.' }, { status: 502 });
    } else if (process.env.RESEND_API_KEY && process.env.CONTACT_TO) {
      // Alternative: send via Resend. Requires a verified sending domain for production.
      const lines = Object.entries(data)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`)
        .join('\n');
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || 'Grounded in Solace <onboarding@resend.dev>',
          to: process.env.CONTACT_TO,
          reply_to: email,
          subject: `New ${formName} from the website`,
          text: lines,
        }),
      });
      if (!r.ok) return NextResponse.json({ ok: false, error: 'Could not send right now.' }, { status: 502 });
    } else {
      // No provider configured yet. The form still confirms to the visitor.
      // Add FORMSPREE_FORM_ID (or RESEND_API_KEY + CONTACT_TO) in your environment to receive inquiries.
      console.log('[inquiry] no provider configured:', { ...data, _subject: `Grounded in Solace, ${formName}` });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Could not send right now.' }, { status: 500 });
  }
}
