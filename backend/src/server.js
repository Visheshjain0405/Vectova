import "dotenv/config";
import express from "express";
import cors from "cors";
import { Resend } from "resend";

const app = express();
const port = Number(process.env.PORT) || 8000;

const resendApiKey = process.env.RESEND_API_KEY;
if (!resendApiKey) {
  console.warn("[vectova-backend] Warning: RESEND_API_KEY is not set.");
}
const resend = resendApiKey ? new Resend(resendApiKey) : null;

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

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "vectova-backend" });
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

  if (!resend) {
    return res
      .status(500)
      .json({ error: "Email service is not configured on the server." });
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Vectova <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "visheshjain0405@gmail.com";

  const subject = `New Project Inquiry: ${cleanService} — ${cleanName}`;
  const safeMessageHtml = cleanMessage
    ? escapeHtml(cleanMessage).replace(/\n/g, "<br />")
    : "<em>Not specified</em>";

  try {
    const { data, error } = await resend.emails.send({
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
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #fafafa; border: 1px solid #262626; border-radius: 12px;">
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
        </div>
      `,
    });

    if (error) {
      console.error("[vectova-backend] Resend error:", error);
      return res.status(502).json({
        error: error.message || "Failed to send inquiry email.",
      });
    }

    return res.status(200).json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("[vectova-backend] Unexpected error:", err);
    return res.status(500).json({
      error: "Unable to send your inquiry right now. Please try again.",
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
