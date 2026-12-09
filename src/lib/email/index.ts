import "server-only";

import nodemailer from "nodemailer";
import { Resend } from "resend";
import { getServerEnv } from "@/lib/env";

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
}

export interface EmailDispatchResult {
  status: "sent" | "failed" | "pending";
  provider: "resend" | "smtp" | "none";
  detail?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderOwnerEmailHtml(payload: ContactEmailPayload): string {
  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const subject = escapeHtml(payload.subject || "Portfolio Contact");
  const company = payload.company ? escapeHtml(payload.company) : "—";
  const message = escapeHtml(payload.message).replaceAll("\n", "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#f5f5f7; padding:28px 16px; color:#1d1d1f;">
      <div style="max-width:560px; margin:0 auto; background:#ffffff; border:1px solid #e5e5ea; border-radius:16px; padding:24px;">
        <div style="font-size:12px; color:#007aff; font-weight:600; text-transform:uppercase; letter-spacing:0.06em;">New Portfolio Message</div>
        <h2 style="margin:6px 0 16px; font-size:20px; color:#1d1d1f;">${subject}</h2>
        <p style="margin:0 0 8px; font-size:14px;"><strong>From:</strong> ${name} (${email})</p>
        <p style="margin:0 0 16px; font-size:14px;"><strong>Company:</strong> ${company}</p>
        <div style="background:#f5f5f7; border-radius:12px; padding:14px 16px; font-size:14px; line-height:1.6; color:#1d1d1f;">
          ${message}
        </div>
        <p style="margin:16px 0 0; font-size:12px; color:#86868b;">Reply directly to respond to ${name}.</p>
      </div>
    </div>
  `.trim();
}

function renderAutoReplyHtml(payload: ContactEmailPayload): string {
  const name = escapeHtml(payload.name);
  const subject = escapeHtml(payload.subject || "your inquiry");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#f5f5f7; padding:28px 16px; color:#1d1d1f;">
      <div style="max-width:560px; margin:0 auto; background:#ffffff; border:1px solid #e5e5ea; border-radius:16px; padding:24px;">
        <div style="font-size:12px; color:#007aff; font-weight:600;">Muhammad Awais Latif</div>
        <h2 style="margin:6px 0 12px; font-size:19px; color:#1d1d1f;">Thanks for reaching out, ${name}.</h2>
        <p style="margin:0 0 14px; font-size:14px; line-height:1.6; color:#3a3a3c;">
          I've received your message regarding <strong>${subject}</strong> and will reply personally within 1 business day (PKT · UTC+5).
        </p>
        <p style="margin:0; font-size:12px; color:#86868b;">
          Sent via my interactive macOS Portfolio · Senior Frontend &amp; Full-Stack AI Engineer
        </p>
      </div>
    </div>
  `.trim();
}

/**
 * Unified transactional email adapter supporting Resend (default Free Tier)
 * or custom-domain SMTP (`EMAIL_PROVIDER=smtp`). Gracefully degrades to
 * `status: "pending"` when running locally without credentials.
 */
export async function sendContactEmails(
  payload: ContactEmailPayload
): Promise<EmailDispatchResult> {
  const env = getServerEnv();
  const cleanSubject = payload.subject.trim() || `Message from ${payload.name}`;
  const ownerHtml = renderOwnerEmailHtml(payload);
  const replyHtml = renderAutoReplyHtml(payload);

  if (env.emailProvider === "smtp") {
    if (!env.smtpHost || !env.smtpUser || !env.smtpPass) {
      return {
        status: "pending",
        provider: "none",
        detail: "SMTP credentials are not configured yet.",
      };
    }

    try {
      const transporter = nodemailer.createTransport({
        host: env.smtpHost,
        port: env.smtpPort,
        secure: env.smtpSecure,
        auth: {
          user: env.smtpUser,
          pass: env.smtpPass,
        },
      });

      await transporter.sendMail({
        from: env.contactFromEmail,
        to: env.contactToEmail,
        replyTo: payload.email,
        subject: `[Portfolio] ${cleanSubject}`,
        html: ownerHtml,
      });

      await transporter
        .sendMail({
          from: env.contactFromEmail,
          to: payload.email,
          subject: `Received: ${cleanSubject}`,
          html: replyHtml,
        })
        .catch(() => null);

      return { status: "sent", provider: "smtp" };
    } catch (error) {
      return {
        status: "failed",
        provider: "smtp",
        detail: error instanceof Error ? error.message : "SMTP delivery error",
      };
    }
  }

  if (!env.resendApiKey) {
    return {
      status: "pending",
      provider: "none",
      detail: "RESEND_API_KEY is not configured yet.",
    };
  }

  try {
    const resend = new Resend(env.resendApiKey);
    const { error } = await resend.emails.send({
      from: env.contactFromEmail,
      to: [env.contactToEmail],
      replyTo: payload.email,
      subject: `[Portfolio] ${cleanSubject}`,
      html: ownerHtml,
    });

    if (error) {
      return {
        status: "failed",
        provider: "resend",
        detail: error.message,
      };
    }

    await resend.emails
      .send({
        from: env.contactFromEmail,
        to: [payload.email],
        subject: `Received: ${cleanSubject}`,
        html: replyHtml,
      })
      .catch(() => null);

    return { status: "sent", provider: "resend" };
  } catch (error) {
    return {
      status: "failed",
      provider: "resend",
      detail: error instanceof Error ? error.message : "Resend delivery error",
    };
  }
}
