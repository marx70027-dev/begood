import { NextResponse } from "next/server";
import { Resend } from "resend";

let resend: Resend;
function getResend() {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY);
  return resend;
}

const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function row(label: string, value: string) {
  if (!value) return "";
  return `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;vertical-align:top;">${label}</td><td style="padding:8px;border-bottom:1px solid #eee;">${value}</td></tr>`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      country,
      company,
      businessType,
      serviceNeeded,
      budget,
      timeline,
      goals,
      message,
    } = body;

    if (!phone?.trim() || !PHONE_REGEX.test(phone.trim())) {
      return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
    }
    if (!country) {
      return NextResponse.json({ error: "Country required" }, { status: 400 });
    }
    if (!businessType) {
      return NextResponse.json({ error: "Business type required" }, { status: 400 });
    }
    if (email && typeof email === "string" && email.trim() && !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const { error } = await getResend().emails.send({
      from: "weblirev.com <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || "mateostopic2703@gmail.com",
      subject: `New Website Request — ${businessType}`,
      html: `
        <h2>New Website Request from weblirev.com</h2>
        <table style="border-collapse:collapse;width:100%;max-width:560px;">
          ${row("Name", escapeHtml(name))}
          ${row("Email", escapeHtml(email))}
          ${row("Phone", escapeHtml(phone))}
          ${row("Country", escapeHtml(country))}
          ${row("Company / site", escapeHtml(company))}
          ${row("Business Type", escapeHtml(businessType))}
          ${row("Service needed", escapeHtml(serviceNeeded))}
          ${row("Budget", escapeHtml(budget))}
          ${row("Timeline", escapeHtml(timeline))}
          ${row("Goals", escapeHtml(goals))}
          ${row("Message", escapeHtml(message) || "—")}
        </table>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
