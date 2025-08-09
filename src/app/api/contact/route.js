// app/api/contact/route.js
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { companyName, contactName, email, phone, service, budget, description } = await req.json();

    if (!contactName || !phone || !email) {
      return new Response(JSON.stringify({ success: false, message: 'Missing required fields.' }), { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.MAIL_USER,       // Website owner's email
        pass: process.env.MAIL_PASS        // Gmail App Password
      }
    });

    const mailOptions = {
      from: `"${contactName}" <${email}>`,  // ✅ Show client name/email as sender
      to: process.env.MAIL_USER,            // ✅ Send to website owner
      subject: `New Contact Form Submission from ${contactName}`,
      html: `
        <h2>New Inquiry</h2>
        <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
        <p><strong>Name:</strong> ${contactName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service || 'N/A'}</p>
        <p><strong>Budget:</strong> ${budget || 'N/A'}</p>
        <p><strong>Description:</strong></p>
        <p>${description || 'N/A'}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Email sent successfully!' }, { status: 200 })
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ success: false, message: 'Email send failed.' }, { status: 500 });
  }
}
