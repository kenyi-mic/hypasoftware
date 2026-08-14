// app/api/contact/route.ts (App Router)
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, company, phone, inquiryType } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.SMTP_FROM || `"${name}" <${email}>`,
      to: "info@hypasoftware.com",
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #4b5563; }
              .value { margin-top: 5px; padding: 10px; background: white; border-radius: 5px; border: 1px solid #e5e7eb; }
              .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>New Contact Form Submission</h2>
              </div>
              <div class="content">
                <div class="field">
                  <div class="label">Name:</div>
                  <div class="value">${name}</div>
                </div>
                <div class="field">
                  <div class="label">Email:</div>
                  <div class="value">${email}</div>
                </div>
                ${company ? `<div class="field"><div class="label">Company:</div><div class="value">${company}</div></div>` : ""}
                ${phone ? `<div class="field"><div class="label">Phone:</div><div class="value">${phone}</div></div>` : ""}
                <div class="field">
                  <div class="label">Inquiry Type:</div>
                  <div class="value">${inquiryType}</div>
                </div>
                <div class="field">
                  <div class="label">Subject:</div>
                  <div class="value">${subject}</div>
                </div>
                <div class="field">
                  <div class="label">Message:</div>
                  <div class="value" style="white-space: pre-wrap;">${message}</div>
                </div>
              </div>
              <div class="footer">
                <p>This email was sent from the Hypa Software contact form.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        New Contact Form Submission
        --------------------------
        Name: ${name}
        Email: ${email}
        ${company ? `Company: ${company}` : ""}
        ${phone ? `Phone: ${phone}` : ""}
        Inquiry Type: ${inquiryType}
        Subject: ${subject}
        Message: ${message}
        --------------------------
        This email was sent from the Hypa Software contact form.
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Optional: Send auto-reply to user
    if (process.env.SEND_AUTO_REPLY === "true") {
      const autoReplyOptions = {
        from:
          process.env.SMTP_FROM || '"Hypa Software" <info@hypasoftware.com>',
        to: email,
        subject: "Thank you for contacting Hypa Software",
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
                .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
                .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 14px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h2>Thank You for Contacting Us!</h2>
                </div>
                <div class="content">
                  <p>Dear ${name},</p>
                  <p>Thank you for reaching out to Hypa Software. We have received your message and will get back to you within 24-48 hours.</p>
                  <p>For your reference, here's a summary of your inquiry:</p>
                  <ul>
                    <li><strong>Subject:</strong> ${subject}</li>
                    <li><strong>Inquiry Type:</strong> ${inquiryType}</li>
                  </ul>
                  <p>If you need immediate assistance, please call us at +211 912 345 678.</p>
                  <br>
                  <p>Best regards,</p>
                  <p><strong>The Hypa Software Team</strong></p>
                </div>
                <div class="footer">
                  <p>© ${new Date().getFullYear()} Hypa Software. All rights reserved.</p>
                </div>
              </div>
            </body>
          </html>
        `,
        text: `
          Thank You for Contacting Us!
          
          Dear ${name},
          
          Thank you for reaching out to Hypa Software. We have received your message and will get back to you within 24-48 hours.
          
          For your reference, here's a summary of your inquiry:
          Subject: ${subject}
          Inquiry Type: ${inquiryType}
          
          If you need immediate assistance, please call us at +211 912 345 678.
          
          Best regards,
          The Hypa Software Team
          
          © ${new Date().getFullYear()} Hypa Software. All rights reserved.
        `,
      };

      await transporter.sendMail(autoReplyOptions);
    }

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
