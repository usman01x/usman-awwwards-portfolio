/* ==========================================================================
   BACKEND/SERVER.JS — Express Static Host & Secure /api/contact Endpoint
   ========================================================================== */

const path = require("path");
const dotenv = require("dotenv");
const express = require("express");
const { isConfigured, sendPortfolioMessage } = require("./mailer");

dotenv.config({ path: path.resolve(__dirname, "../config/.env") });

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const rootDir = path.resolve(__dirname, "..");

app.use(express.json({ limit: "16kb" }));
app.use(express.static(rootDir));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, emailConfigured: isConfigured() });
});

app.post("/api/contact", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!message || message.length > 4000) {
    return res.status(400).json({
      ok: false,
      error: "Please enter a valid message (1 to 4000 characters)."
    });
  }

  try {
    await sendPortfolioMessage(message);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact delivery failed:", err.message);
    return res.status(err.statusCode || 500).json({
      ok: false,
      error:
        err.statusCode === 503
          ? err.message
          : "Unable to deliver email right now. Check server configuration."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Usman Portfolio running at http://localhost:${PORT}`);
  console.log(`Email delivery configured: ${isConfigured()}`);
});
