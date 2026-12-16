import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { normalizePhone, text, validateCareers } from '@/lib/formValidation';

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
    const fields = validateCareers(body);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json({ error: 'Invalid input', fields }, { status: 400 });
    }
    const name = text(body.name);
    const email = text(body.email);
    const phone = normalizePhone(body.phone) ?? undefined;
    const role = text(body.role);
    const portfolio = text(body.portfolio) || undefined;
    const resume = text(body.resume);
    const message = text(body.message) || undefined;

    makeTransport().sendMail({
      from: `"BrandThink Website" <${process.env.SMTP_USER}>`,
      to: [process.env.SMTP_TO ?? 'adityaraj@thebrandthink.com', 'ankit.rohilla@thebrandthink.com'],
      replyTo: email,
      subject: `Application: ${name} — ${role}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone ?? 'N/A'}\nRole: ${role}\nPortfolio: ${portfolio ?? 'N/A'}\nResume: ${resume}\n\n${message ?? ''}`,
      html: `
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone ?? 'N/A'}</p>
        <p><b>Role:</b> ${role}</p>
        <p><b>Portfolio:</b> ${portfolio ? `<a href="${portfolio}">${portfolio}</a>` : 'N/A'}</p>
        <p><b>Resume:</b> <a href="${resume}">${resume}</a></p>
        ${message ? `<hr><p>${message.replace(/\n/g, '<br>')}</p>` : ''}
      `,
    }).catch(err => console.error('Careers email error:', err));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Careers API error:', err);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
