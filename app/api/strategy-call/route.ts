import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { sendToPulse } from '@/lib/pulse';
import { normalizePhone, text, validateStrategyCall } from '@/lib/formValidation';

function makeTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.zoho.in',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Record<string, unknown>;
    const fields = validateStrategyCall(body);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json({ error: 'Invalid input', fields }, { status: 400 });
    }
    const name = text(body.name);
    const email = text(body.email);
    const phone = normalizePhone(body.phone)!;
    const company = text(body.company) || undefined;
    const preferredTime = text(body.preferredTime) || undefined;

    // The request is saved if either BT Pulse or the email notification gets it.
    const [savedInPulse, emailed] = await Promise.all([
      sendToPulse('strategy-call', { name, email, phone, company, preferredTime, page: req.headers.get('referer') ?? undefined }),
      makeTransport().sendMail({
        from: `"BrandThink Website" <${process.env.SMTP_USER}>`,
        to: [process.env.SMTP_TO ?? 'adityaraj@thebrandthink.com'],
        replyTo: email,
        subject: `Strategy Call Request: ${name}${company ? ` — ${company}` : ''}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone ?? 'N/A'}\nCompany: ${company ?? 'N/A'}\nPreferred Time: ${preferredTime ?? 'Not specified'}`,
        html: `
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Phone:</b> ${phone ?? 'N/A'}</p>
          <p><b>Company:</b> ${company ?? 'N/A'}</p>
          <p><b>Preferred Time:</b> ${preferredTime ?? 'Not specified'}</p>
        `,
      }).then(
        () => true,
        (err) => {
          console.error('Strategy call email error:', err);
          return false;
        },
      ),
    ]);

    if (!savedInPulse && !emailed) {
      return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Strategy call API error:', err);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
