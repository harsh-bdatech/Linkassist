import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Email configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const emailStyles = `
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; 
      line-height: 1.6; 
      color: #333333; 
      margin: 0; 
      padding: 0; 
      background-color: #f5f5f5; 
    }
    .container { 
      max-width: 600px; 
      margin: 20px auto; 
      background: #ffffff; 
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .header { 
      background: #0A66C2; 
      color: #ffffff; 
      padding: 24px; 
      text-align: center; 
      display: block;
    }
    .header img {
      display: block;
      margin: 0 auto 12px;
      max-width: 150px;
      height: auto;
    }
    .header h1 { 
      margin: 0; 
      font-size: 20px; 
      font-weight: 600; 
    }
    .content { 
      padding: 32px 24px; 
    }
    .info-box { 
      background: #f8f9fa; 
      padding: 20px; 
      border-radius: 6px; 
      margin: 20px 0; 
      border-left: 4px solid #0A66C2;
    }
    .footer { 
      background: #f8f9fa; 
      padding: 20px 24px; 
      text-align: center; 
      font-size: 14px; 
      color: #6c757d; 
    }
    .footer a { 
      color: #0A66C2; 
      text-decoration: none; 
    }
    a { color: #0A66C2; text-decoration: none; }
    a:hover { text-decoration: underline; }
    p { margin: 0 0 16px 0; }
    strong { color: #2c3e50; }
    img { border: 0; display: block; outline: none; text-decoration: none; }
  </style>
`;

// Blog newsletter sign-ups have no list yet, so each one is emailed to the support inbox.
async function subscribeNewsletter(formData) {
  const email = String(formData.get("email") || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ status: "error", message: "Please enter a valid email address", fieldErrors: { email: "Invalid email" } }, { status: 400 });
  }
  await transporter.sendMail({
    from: `"LinkAssist Blog" <no-reply@linkassist.ai>`,
    to: "support@linkassist.ai",
    replyTo: email,
    subject: `Subscribed for newsletter (blog) - ${email}`,
    text: `New blog newsletter sign-up\n\nEmail: ${email}\nSubmitted: ${new Date().toISOString()}\n`,
  });
  return NextResponse.json({ status: "success", message: "You're subscribed. Watch your inbox.", fieldErrors: null });
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    if (formData.get("intent") === "newsletter") return await subscribeNewsletter(formData);

    // Get the site URL from environment
    const siteUrl = process.env.NEXTAUTH_URL || "https://linkassist.ai";
    const logoUrl = `${siteUrl}/linkassist.svg`;

    // Check if SMTP is configured
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      const contactData = {
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        topic: formData.get("topic"),
        message: formData.get("message"),
        timestamp: new Date().toISOString(),
      };

      return NextResponse.json({
        status: "success",
        message:
          "Thanks for reaching out! We'll get back to you within 1-2 business days.",
        fieldErrors: null,
      });
    }

    // Extract form data
    const name = formData.get("name");
    const email = formData.get("email");
    const company = formData.get("company");
    const topic = formData.get("topic");
    const message = formData.get("message");

    // Validation
    const fieldErrors = {};

    if (!name || name.trim().length < 2) {
      fieldErrors.name = "Name must be at least 2 characters";
    }

    if (!email || !email.includes("@")) {
      fieldErrors.email = "Please enter a valid email address";
    }

    if (!topic) {
      fieldErrors.topic = "Please select a topic";
    }

    if (!message || message.trim().length < 10) {
      fieldErrors.message = "Message must be at least 10 characters";
    }

    // If there are validation errors, return them
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json({
        status: "error",
        message: "Please fix the errors below",
        fieldErrors,
      });
    }

    // Create contact data object
    const contactData = {
      name: name.trim(),
      email: email.trim(),
      company: company?.trim() || "Not provided",
      topic: topic.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") || "Unknown",
      ip:
        request.headers.get("x-forwarded-for") ||
        request.headers.get("x-real-ip") ||
        "Unknown",
    };

    // Log the contact form submission

    // Email to support team
    const supportEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Contact Form Submission</title>
        ${emailStyles}
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img src="${logoUrl}" alt="LinkAssist Logo" style="max-width: 120px; height: auto; margin-bottom: 12px;">
            <h1>New Contact Form Submission</h1>
          </div>
          
          <div class="content">
            <p><strong>New contact form submission received:</strong></p>
            
            <div class="info-box">
              <p><strong>Name:</strong> ${contactData.name}</p>
              <p><strong>Email:</strong> ${contactData.email}</p>
              <p><strong>Company:</strong> ${contactData.company}</p>
              <p><strong>Topic:</strong> ${contactData.topic}</p>
              <p><strong>Submitted:</strong> ${new Date(
                contactData.timestamp
              ).toLocaleString()}</p>
            </div>
            
            <div class="info-box">
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; margin-top: 12px;">${
                contactData.message
              }</p>
            </div>
            
            <p><strong>Reply to:</strong> <a href="mailto:${
              contactData.email
            }">${contactData.email}</a></p>
          </div>
          
          <div class="footer">
            <p>LinkAssist Contact Form | <a href="${
              process.env.NEXTAUTH_URL
            }/dashboard">Dashboard</a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Confirmation email to user
    const userEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Thank you for contacting LinkAssist</title>
        ${emailStyles}
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img src="${logoUrl}" alt="LinkAssist Logo" style="max-width: 120px; height: auto; margin-bottom: 12px;">
            <h1>Thank you for contacting LinkAssist</h1>
          </div>
          
          <div class="content">
            <p><strong>Hello ${contactData.name},</strong></p>
            
            <p>Thank you for reaching out to us! We've received your message and our team will get back to you within 1-2 business days.</p>
            
            <div class="info-box">
              <p><strong>What you submitted:</strong></p>
              <p><strong>Topic:</strong> ${contactData.topic}</p>
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; margin-top: 8px; font-style: italic;">"${contactData.message}"</p>
            </div>
            
            <p>In the meantime, feel free to explore our <a href="${process.env.NEXTAUTH_URL}" style="color: #0A66C2;">platform features</a> or check out our <a href="${process.env.NEXTAUTH_URL}/pricing" style="color: #0A66C2;">pricing plans</a>.</p>
            
            <p>Best regards,<br>The LinkAssist Team</p>
          </div>
          
          <div class="footer">
            <p>© 2026 LinkAssist. All rights reserved.</p>
            <p><a href="${process.env.NEXTAUTH_URL}">Visit our website</a> | <a href="mailto:support@linkassist.ai">Contact support</a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      // Send email to support team
      await transporter.sendMail({
        from: `"LinkAssist Contact" <no-reply@linkassist.ai>`,
        to: "support@linkassist.ai",
        replyTo: contactData.email,
        subject: `New Contact: ${contactData.topic} - ${contactData.name}`,
        html: supportEmailHtml,
        text: `
New contact form submission:

Name: ${contactData.name}
Email: ${contactData.email}
Company: ${contactData.company}
Topic: ${contactData.topic}
Message: ${contactData.message}

Reply to: ${contactData.email}
        `,
      });

      // Send confirmation email to user
      await transporter.sendMail({
        from: `"LinkAssist" <no-reply@linkassist.ai>`,
        to: contactData.email,
        replyTo: "support@linkassist.ai",
        subject: "Thank you for contacting LinkAssist",
        html: userEmailHtml,
        text: `
Hello ${contactData.name},

Thank you for reaching out to us! We've received your message about "${contactData.topic}" and our team will get back to you within 1-2 business days.

Your message: "${contactData.message}"

Best regards,
The LinkAssist Team

Visit our website: ${process.env.NEXTAUTH_URL}
        `,
      });
    } catch (emailError) {
      console.error("Failed to send contact form emails", {
        error: emailError.message,
        contactData,
      });

      // Still return success to user, but log the email failure
      console.error("Email sending failed:", emailError);
    }

    return NextResponse.json({
      status: "success",
      message:
        "Thanks for reaching out! We'll get back to you within 1-2 business days.",
      fieldErrors: null,
    });
  } catch (error) {
    console.error("Contact form submission error", {
      error: error.message,
      stack: error.stack,
    });

    return NextResponse.json(
      {
        status: "error",
        message: "Something went wrong. Please try again later.",
        fieldErrors: null,
      },
      { status: 500 }
    );
  }
}
