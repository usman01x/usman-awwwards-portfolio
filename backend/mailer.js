/* ==========================================================================
   BACKEND/MAILER.JS — Secure Email Delivery via Environment Variables
   Supports Nodemailer (SMTP) or Resend REST API without exposing secrets.
   ========================================================================== */

const nodemailer = require("nodemailer");

function getConfig() {
  return {
    provider: (process.env.EMAIL_PROVIDER || "smtp").toLowerCase(),
    recipientEmail: process.env.RECIPIENT_EMAIL || "",
    fromEmail: process.env.FROM_EMAIL || process.env.SMTP_USER || "",
    smtpHost: process.env.SMTP_HOST || "",
    smtpPort: Number(process.env.SMTP_PORT) || 587,
    smtpSecure: process.env.SMTP_SECURE === "true",
    smtpUser: process.env.SMTP_USER || "",
    smtpPass: process.env.SMTP_PASS || "",
    resendApiKey: process.env.RESEND_API_KEY || ""
  };
}

function isConfigured() {
  const cfg = getConfig();
  if (!cfg.recipientEmail || !cfg.fromEmail) return false;
  if (cfg.provider === "resend") return Boolean(cfg.resendApiKey);
  return Boolean(cfg.smtpHost && cfg.smtpUser && cfg.smtpPass);
}

async function sendPortfolioMessage(messageText) {
  const cfg = getConfig();
  if (!isConfigured()) {
    const err = new Error("Email delivery is not configured yet in config/.env.");
    err.statusCode = 503;
    throw err;
  }

  const subject = "New Message from Usman Portfolio";
  const cleanText = String(messageText).trim();

  if (cfg.provider === "resend") {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: cfg.fromEmail,
        to: [cfg.recipientEmail],
        subject,
        text: cleanText
      })
    });
    if (!res.ok) throw new Error(`Resend API error ${res.status}`);
    return await res.json();
  }

  const transporter = nodemailer.createTransport({
    host: cfg.smtpHost,
    port: cfg.smtpPort,
    secure: cfg.smtpSecure,
    auth: { user: cfg.smtpUser, pass: cfg.smtpPass }
  });

  return await transporter.sendMail({
    from: `"Portfolio Contact" <${cfg.fromEmail}>`,
    to: cfg.recipientEmail,
    subject,
    text: cleanText
  });
}

module.exports = { isConfigured, sendPortfolioMessage };
