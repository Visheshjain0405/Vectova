import "dotenv/config";
import express from "express";
import cors from "cors";
import { Resend } from "resend";
import nodemailer from "nodemailer";

const app = express();
const port = Number(process.env.PORT) || 8000;

const resendApiKey = process.env.RESEND_API_KEY || "";
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
const smtpPort = Number(process.env.SMTP_PORT) || 465;
const smtpSecure = process.env.SMTP_SECURE !== "false";
const smtpUser = process.env.SMTP_USER || "contact@vectova.in";
const smtpPass = process.env.SMTP_PASS || "";

const transporter =
  !resend && smtpPass
    ? nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      })
    : null;

if (!resend && !transporter) {
  console.warn(
    "[vectova-backend] Warning: Neither RESEND_API_KEY nor SMTP_PASS is set."
  );
}

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
  })
);

app.use(express.json({ limit: "64kb" }));

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapEmailHtml(innerHtml) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #fafafa; border: 1px solid #262626; border-radius: 12px;">
      ${innerHtml}
    </div>
  `;
}

async function sendEmail({ from, to, replyTo, subject, text, html }) {
  if (resend) {
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo,
      subject,
      text,
      html,
    });
    if (error) {
      throw new Error(error.message || "Resend failed to send email.");
    }
    return data?.id;
  }

  if (transporter) {
    const info = await transporter.sendMail({
      from,
      to,
      replyTo,
      subject,
      text,
      html,
    });
    return info?.messageId;
  }

  throw new Error("Email service is not configured on the server.");
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "vectova-backend",
    mailer: resend ? "resend" : transporter ? "smtp" : "none",
  });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, service, message } = req.body || {};

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanService =
    typeof service === "string" && service.trim()
      ? service.trim()
      : "General Inquiry";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (!cleanName || cleanName.length > 120) {
    return res
      .status(400)
      .json({ error: "Please provide your name or company (max 120 characters)." });
  }

  if (!cleanEmail || cleanEmail.length > 160 || !EMAIL_REGEX.test(cleanEmail)) {
    return res
      .status(400)
      .json({ error: "Please provide a valid work email address." });
  }

  if (cleanMessage.length > 5000) {
    return res
      .status(400)
      .json({ error: "Project overview must be under 5000 characters." });
  }

  if (!resend && !transporter) {
    return res
      .status(500)
      .json({ error: "Email service is not configured on the server." });
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    process.env.SMTP_FROM ||
    "Vectova <contact@vectova.in>";
  const toEmail = process.env.CONTACT_TO_EMAIL || "contact@vectova.in";

  const subject = `New Project Inquiry: ${cleanService} — ${cleanName}`;
  const safeMessageHtml = cleanMessage
    ? escapeHtml(cleanMessage).replace(/\n/g, "<br />")
    : "<em>Not specified</em>";

  try {
    // 1. Notify Vectova admin at contact@vectova.in
    const messageId = await sendEmail({
      from: fromEmail,
      to: toEmail,
      replyTo: cleanEmail,
      subject,
      text: [
        `New Project Inquiry via Vectova Website`,
        ``,
        `Name / Company: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Service: ${cleanService}`,
        ``,
        `Project Overview:`,
        cleanMessage || "Not specified",
      ].join("\n"),
      html: wrapEmailHtml(`
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #fafafa;">New Project Inquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #a3a3a3; width: 140px;">Name / Company</td>
            <td style="padding: 8px 0; color: #fafafa; font-weight: 600;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #a3a3a3;">Work Email</td>
            <td style="padding: 8px 0; color: #fafafa;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #fafafa;">${escapeHtml(cleanEmail)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #a3a3a3;">Service</td>
            <td style="padding: 8px 0; color: #fafafa;">${escapeHtml(cleanService)}</td>
          </tr>
        </table>
        <div style="padding: 16px; background: #111111; border: 1px solid #262626; border-radius: 8px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #a3a3a3; margin-bottom: 8px;">Project Overview</div>
          <div style="font-size: 14px; line-height: 1.6; color: #fafafa;">${safeMessageHtml}</div>
        </div>
      `),
    });

    // 2. Send thank-you confirmation email to the user
    let autoReplySent = false;
    try {
      await sendEmail({
        from: fromEmail,
        to: cleanEmail,
        replyTo: toEmail,
        subject: "Thank you for contacting Vectova",
        text: [
          `Hi ${cleanName},`,
          ``,
          `Thank you for reaching out to Vectova regarding ${cleanService}.`,
          `We have received your project inquiry and our team will review it and get back to you within 24 business hours.`,
          ``,
          `If you have any additional details to share, simply reply to this email or write to ${toEmail}.`,
          ``,
          `Best regards,`,
          `Vectova — Build Smarter. Scale Faster.`,
          `https://www.vectova.in`,
        ].join("\n"),
        html: wrapEmailHtml(`
          <h2 style="margin: 0 0 12px; font-size: 20px; color: #fafafa;">Thank you for contacting Vectova</h2>
          <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #d4d4d4;">
            Hi ${escapeHtml(cleanName)},
          </p>
          <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #d4d4d4;">
            Thank you for reaching out regarding <strong style="color: #fafafa;">${escapeHtml(cleanService)}</strong>. We have received your inquiry and our team will respond within <strong style="color: #fafafa;">24 business hours</strong>.
          </p>
          <div style="padding: 16px; background: #111111; border: 1px solid #262626; border-radius: 8px; margin-bottom: 20px;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #a3a3a3; margin-bottom: 8px;">Your Submission</div>
            <div style="font-size: 14px; line-height: 1.6; color: #fafafa;">${safeMessageHtml}</div>
          </div>
          <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #a3a3a3;">
            Need to add anything else? Reply directly to this email or reach us at <a href="mailto:${escapeHtml(toEmail)}" style="color: #fafafa;">${escapeHtml(toEmail)}</a>.
          </p>
          <hr style="border: none; border-top: 1px solid #262626; margin: 20px 0;" />
          <p style="margin: 0; font-size: 12px; color: #a3a3a3;">
            Vectova &mdash; Build Smarter. Scale Faster. &bull; <a href="https://www.vectova.in" style="color: #fafafa; text-decoration: none;">vectova.in</a>
          </p>
        `),
      });
      autoReplySent = true;
    } catch (replyErr) {
      console.warn("[vectova-backend] Thank-you email failed:", replyErr.message);
    }

    return res.status(200).json({ ok: true, id: messageId, autoReplySent });
  } catch (err) {
    console.error("[vectova-backend] Mail error:", err);
    return res.status(502).json({
      error: err.message || "Unable to send your inquiry right now. Please try again.",
    });
  }
});

const KEEP_ALIVE_INTERVAL_MS = 14 * 60 * 1000;

function startKeepAlive() {
  const baseUrl = (
    process.env.KEEP_ALIVE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    ""
  ).replace(/\/+$/, "");

  if (!baseUrl) return;

  const healthUrl = `${baseUrl}/api/health`;
  console.log(`[vectova-backend] Keep-alive cron enabled for ${healthUrl} (every 14m)`);

  const timer = setInterval(async () => {
    try {
      const res = await fetch(healthUrl, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) {
        console.warn(`[vectova-backend] Keep-alive ping returned ${res.status}`);
      }
    } catch (err) {
      console.warn("[vectova-backend] Keep-alive ping failed:", err.message);
    }
  }, KEEP_ALIVE_INTERVAL_MS);

  timer.unref();
}

app.listen(port, () => {
  console.log(`[vectova-backend] Listening on http://localhost:${port}`);
  startKeepAlive();
});
