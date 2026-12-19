import { NextResponse } from "next/server";

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

    // Honeypot anti-spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "delivered", configured: true });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim() || "Portfolio Inquiry via AFFAN.DEV";
    const message = (body.message ?? "").trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ ok: false, error: "Please enter your name (2–100 characters)." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const targetEmail = process.env.CONTACT_TO_EMAIL || "mohammedaffanali43@gmail.com";

    let storedInDatabase = false;
    let notifiedViaEmail = false;
    let notifiedViaWebhook = false;

    // 1. Persist inquiry in Supabase Postgres if configured
    if (supabaseUrl && supabaseServiceKey) {
      const dbRes = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          source: "affan.dev",
        }),
      });
      if (dbRes.ok) {
        storedInDatabase = true;
      } else if (!resendKey && !webhookUrl) {
        return NextResponse.json(
          { ok: false, error: "Database storage returned an error. Please use direct email below." },
          { status: 502 }
        );
      }
    }

    // 2. Deliver direct email notification via Resend if configured
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "AFFAN.DEV <onboarding@resend.dev>",
          to: [targetEmail],
          reply_to: email,
          subject: `[AFFAN.DEV] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          html: `
            <div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#060b14;color:#f1f5f9;border-radius:12px;">
              <p style="font-size:11px;letter-spacing:0.18em;color:#8fc3e6;text-transform:uppercase;margin:0 0 12px;">AFFAN.DEV // NEW CONVERSATION</p>
              <h2 style="margin:0 0 16px;font-size:20px;color:#ffffff;">${escapeHtml(subject)}</h2>
              <p style="margin:0 0 6px;font-size:14px;"><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
              <hr style="border:none;border-top:1px solid rgba(255,255,255,0.12);margin:16px 0;" />
              <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;color:#e2e8f0;margin:0;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!res.ok) {
        if (!storedInDatabase && !webhookUrl) {
          return NextResponse.json(
            { ok: false, error: "Email delivery service returned an error. Please use direct email below." },
            { status: 502 }
          );
        }
      } else {
        notifiedViaEmail = true;
      }
    }

    // 3. Deliver webhook notification (Discord / Formspree / Make / n8n) if configured
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          content: `**New AFFAN.DEV Inquiry**\n**From:** ${name} (${email})\n**Subject:** ${subject}\n\n${message}`,
          source: "affan.dev",
          sentAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        if (!storedInDatabase && !notifiedViaEmail) {
          return NextResponse.json(
            { ok: false, error: "Submission webhook returned an error. Please use direct email below." },
            { status: 502 }
          );
        }
      } else {
        notifiedViaWebhook = true;
      }
    }

    if (storedInDatabase || notifiedViaEmail || notifiedViaWebhook) {
      return NextResponse.json({
        ok: true,
        mode: "delivered",
        configured: true,
        channels: {
          database: storedInDatabase,
          email: notifiedViaEmail,
          webhook: notifiedViaWebhook,
        },
        message: "Your message was delivered directly to Mohammed Affan Ali.",
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      configured: false,
      message:
        "Submission validated. Direct email service is not yet configured on this deployment—use the email client or copy button below to send directly to mohammedaffanali43@gmail.com.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
