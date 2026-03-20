import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ContactEmailTemplate } from '@/components/emails/ContactEmailTemplate';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();
    
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is missing from environment variables');
      return NextResponse.json({ 
        success: false, 
        message: 'Email service configuration missing. Please restart your server.' 
      }, { status: 500 });
    }
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ 
        success: false, 
        message: 'Missing required fields.' 
      }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['keshavmalik0756@gmail.com'],
      subject: `New Message: ${subject}`,
      replyTo: email,
      react: <ContactEmailTemplate name={name} email={email} subject={subject} message={message} />,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ 
        success: false, 
        message: 'Email service error.' 
      }, { status: 500 });
    }
    
    return NextResponse.json({ 
      success: true, 
      data 
    }, { status: 200 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error.' 
    }, { status: 500 });
  }
}
