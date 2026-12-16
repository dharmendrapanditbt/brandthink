import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { sendToPulse } from '@/lib/pulse';
import { normalizePhone, text, validateContact } from '@/lib/formValidation';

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
    const fields = validateContact(body);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json({ error: 'Invalid input', fields }, { status: 400 });
    }
    const name = text(body.name);
    const email = text(body.email);
    const phone = normalizePhone(body.phone)!;
    const company = text(body.company) || undefined;
    const message = text(body.message);

    // Also record the message as a lead in BT Pulse. Best-effort: the email below goes out either way.
    await sendToPulse('contact', { name, email, phone, company, message, page: req.headers.get('referer') ?? undefined });

    makeTransport().sendMail({
      from: `"BrandThink Website" <${process.env.SMTP_USER}>`,
      to: [process.env.SMTP_TO ?? 'adityaraj@thebrandthink.com', 'ankit.rohilla@thebrandthink.com'],
      replyTo: email,
      subject: `Contact: ${name}${company ? ` — ${company}` : ''}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone ?? 'N/A'}\nCompany: ${company ?? 'N/A'}\n\n${message}`,
      html: `<p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Phone:</b> ${phone ?? 'N/A'}</p><p><b>Company:</b> ${company ?? 'N/A'}</p><hr><p>${message.replace(/\n/g, '<br>')}</p>`,
    }).catch(err => console.error('Contact email error:', err));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
