import crypto from "node:crypto";
import { sign, hashCode, json } from "./_auth.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mailHtml(code, name) {
  const greet = name ? "Hello " + name + "," : "Hello,";
  return (
    "<!DOCTYPE html><html><body style='margin:0;padding:0;background:#07100A;font-family:Segoe UI,Arial,sans-serif;'>" +
    "<table role='presentation' width='100%' cellpadding='0' cellspacing='0'><tr><td align='center' style='padding:40px 16px;'>" +
    "<table role='presentation' width='480' cellpadding='0' cellspacing='0' style='background:#101B13;border:1px solid #1B5E20;border-radius:20px;'>" +
    "<tr><td style='padding:28px 32px;text-align:center;border-bottom:1px solid rgba(27,94,32,0.5);'>" +
    "<h1 style='margin:0;color:#F5FFF7;font-size:22px;letter-spacing:0.02em;'>Mango Guard AI</h1>" +
    "<p style='margin:6px 0 0;color:#8FA898;font-size:13px;'>Sign-in verification</p>" +
    "</td></tr><tr><td style='padding:32px;'>" +
    "<p style='margin:0 0 8px;color:#C9E6D2;font-size:15px;'>" + greet + "</p>" +
    "<p style='margin:0 0 20px;color:#C9E6D2;font-size:15px;line-height:1.6;'>Your one-time verification code for Mango Guard AI is:</p>" +
    "<p style='margin:0 0 24px;text-align:center;font-size:44px;font-weight:800;letter-spacing:14px;color:#00C853;text-shadow:0 0 24px rgba(0,200,83,0.55);'>" + code + "</p>" +
    "<p style='margin:0;color:#8FA898;font-size:13px;line-height:1.6;'>This code expires in <b style='color:#FFD54F;'>5 minutes</b>. If you didn't request this, you can safely ignore this email.</p>" +
    "</td></tr><tr><td style='padding:20px 32px;border-top:1px solid rgba(27,94,32,0.5);text-align:center;color:#5f7a6a;font-size:12px;'>" +
    "© " + new Date().getFullYear() + " Mango Guard AI · AI-powered mango leaf disease detection" +
    "</td></tr></table></td></tr></table></body></html>"
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "method_not_allowed" });

  const { email, name } = req.body || {};
  const clean = String(email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(clean)) return json(res, 400, { error: "invalid_email" });

  const apiKey = process.env.RESEND_API_KEY;
  const secret = process.env.AUTH_SECRET;
  if (!apiKey || !secret) return json(res, 500, { error: "not_configured" });

  const code = crypto.randomInt(100000, 1000000).toString();
  const otpToken = sign({ email: clean, otpHash: hashCode(code) }, secret, 5 * 60);

  const from = process.env.APP_EMAIL || "Mango Guard AI <onboarding@resend.dev>";

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [clean],
        subject: "Your Mango Guard AI verification code",
        html: mailHtml(code, String(name || "").trim()),
      }),
    });
    if (!r.ok) {
      const body = await r.text().catch(() => "");
      console.error("Resend error", r.status, body);
      return json(res, 502, { error: "send_failed" });
    }
  } catch (e) {
    console.error("Resend fetch failed", e);
    return json(res, 502, { error: "send_failed" });
  }

  return json(res, 200, { token: otpToken });
}