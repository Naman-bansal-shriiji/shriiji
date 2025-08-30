// lib/sendMail.ts
import nodemailer from "nodemailer";

interface EmailData {
  name: string;
  email: string;
  contact: string;
  queryType: string;
  message: string;
}

export async function sendMail(data: EmailData) {
  const { name, email, contact, queryType, message } = data;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER!,
      pass: process.env.EMAIL_PASS!,
    },
  });

  const mailOptions = {
    from: `"Website Query" <${process.env.EMAIL_USER}>`,
    to: process.env.TO_EMAIL!,
    subject: `New Query: ${queryType}`,
    html: `
      <h2>New Message from Contact Form</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Contact:</strong> ${contact}</p>
      <p><strong>Query Type:</strong> ${queryType}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Email send error:", error);
    return false;
  }
}
