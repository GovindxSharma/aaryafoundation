import { NextResponse } from "next/server";
import { escapeHtml, getMailTransporter, isValidEmail } from "@/app/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const mailer = getMailTransporter();
    if (!mailer) {
      console.error("EMAIL_USER or EMAIL_PASS is not configured.");
      return NextResponse.json(
        { success: false, error: "Email service is temporarily unavailable." },
        { status: 503 }
      );
    }

    const { user, transporter } = mailer;

    // Admin email
    await transporter.sendMail({
      from: `"Contact Form" <${user}>`,
      to: "aaryagaushala@gmail.com",
      subject: "New Message",
      html: `
        <h2>New Message Received</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Phone:</b> ${escapeHtml(phone)}</p>
        <p><b>Message:</b> ${escapeHtml(message)}</p>
      `,
    });

    // Auto-reply to user
    await transporter.sendMail({
      from: `"Aarya Foundation" <${user}>`,
      to: email,
      subject: "We received your message 🙏",
      html: `
        <h3>Thank you for contacting Aarya Foundation</h3>
        <p>We will get back to you shortly.</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
