import { sign, json } from "./_auth.js";

const OAUTH_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const OAUTH_USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo";

export default async function handler(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const secret = process.env.AUTH_SECRET;

  if (!clientId || !clientSecret || !secret) {
    return json(res, 500, { error: "not_configured" });
  }

  const origin = "https://" + req.headers.host;
  const redirectUri = origin + "/api/google-auth";

  if (req.method === "GET" && req.query.code) {
    try {
      const tokenRes = await fetch(OAUTH_TOKEN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code: String(req.query.code),
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
      });
      if (!tokenRes.ok) {
        const errBody = await tokenRes.text().catch(() => "");
        console.error("Token exchange failed", tokenRes.status, errBody);
        throw new Error("token_exchange_failed");
      }
      const tokens = await tokenRes.json();

      const infoRes = await fetch(OAUTH_USERINFO_URL, {
        headers: { Authorization: "Bearer " + tokens.access_token },
      });
      if (!infoRes.ok) throw new Error("userinfo_failed");
      const info = await infoRes.json();

      const email = String(info.email || "");
      const name = String(info.name || info.given_name || "").trim() || "Farmer";

      const session = sign({ email, name }, secret, 30 * 24 * 60 * 60);

      const url = new URL("/", origin);
      url.searchParams.set("auth", session);
      url.searchParams.set("email", email);
      url.searchParams.set("name", name);
      res.status(302).setHeader("Location", url.toString()).end();
      return;
    } catch (e) {
      console.error("Google auth error", e);
      res.status(302).setHeader("Location", origin + "/?auth_error=1").end();
      return;
    }
  }

  if (req.method === "GET") {
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "openid email profile",
      prompt: "select_account",
      state: sign({ t: "gauth" }, secret, 10 * 60),
    });
    res.status(302).setHeader("Location", OAUTH_AUTH_URL + "?" + params.toString()).end();
    return;
  }

  return json(res, 405, { error: "method_not_allowed" });
}