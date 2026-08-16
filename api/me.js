import { verify, json } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "method_not_allowed" });

  const secret = process.env.AUTH_SECRET;
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  const payload = verify(token, secret);
  if (!payload || !payload.email) return json(res, 401, { error: "invalid_session" });

  return json(res, 200, { email: payload.email, name: payload.name });
}