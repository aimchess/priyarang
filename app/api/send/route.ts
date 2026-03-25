import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { formType, ...formData } = body;

    const data = await resend.emails.send({
      from: 'PriyaRang Academy <onboarding@resend.dev>', // Update to your domain in production
      to: ['contact@priyarang.com'],
      subject: `New ${formType} Submission: ${formData.parentName || formData.studentName}`,
      html: `
        <h2>New ${formType} Submission</h2>
        <pre>${JSON.stringify(formData, null, 2)}</pre>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}