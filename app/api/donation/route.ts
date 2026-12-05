import { NextResponse } from "next/server";
import { escapeHtml, getMailTransporter, isValidEmail } from "@/app/lib/mailer";

const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const amount = String(formData.get("amount") ?? "").trim();
    const address = String(formData.get("address") ?? "").trim();
    const screenshot = formData.get("screenshot");

    if (!name || !email || !phone || !amount) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!(screenshot instanceof File) || screenshot.size === 0) {
      return NextResponse.json(
        { success: false, error: "Payment screenshot is required." },
        { status: 400 }
      );
    }

    if (screenshot.size > MAX_SCREENSHOT_BYTES) {
      return NextResponse.json(
        { success: false, error: "Screenshot must be 5MB or smaller." },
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
    const buffer = Buffer.from(await screenshot.arrayBuffer());

    await transporter.sendMail({
      from: `"Donation Form" <${user}>`,
      to: "aaryagaushala@gmail.com",
      subject: "New Donation",
      html: `
        <h2>Donation Details</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Phone:</b> ${escapeHtml(phone)}</p>
        <p><b>Amount:</b> ₹${escapeHtml(amount)}</p>
        <p><b>Address:</b> ${escapeHtml(address || "Not provided")}</p>
      `,
      attachments: [
        {
          filename: screenshot.name || "payment-screenshot.png",
          content: buffer,
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to submit donation details." },
      { status: 500 }
    );
  }
}
