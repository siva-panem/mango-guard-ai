import { sign, verify, hashCode, constantTimeEqual, json } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "method_not_allowed" });

  const secret = process.env.AUTH_SECRET;
  if (!secret) return json(res, 500, { error: "not_configured" });

  const { token, code, name } = req.body || {};

  const payload = verify(token, secret);
  if (!payload) return json(res, 401, { error: "expired_or_invalid" });

  if (!constantTimeEqual(hashCode(code), payload.otpHash)) {
    return json(res, 401, { error: "invalid_code" });
  }

  const displayName = String(name || "").trim() || "Farmer";
  const sessionToken = sign({ email: payload.email, name: displayName }, secret, 30 * 24 * 60 * 60);

  return json(res, 200, {
    token: sessionToken,
    email: payload.email,
    name: displayName,
  });
}