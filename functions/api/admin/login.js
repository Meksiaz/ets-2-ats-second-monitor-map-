import { fixedTimeSecretMatch, isSameOrigin, jsonResponse, makeSessionCookie } from "../../_utils/auth.js";

export async function onRequestPost({ request, env }) {
  if (!isSameOrigin(request)) return jsonResponse({ error: "Niedozwolone źródło żądania." }, 403);
  if (!env.ADMIN_USERNAME || !env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
    return jsonResponse({ error: "Logowanie administratora nie jest skonfigurowane w Cloudflare." }, 503);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 4096) return jsonResponse({ error: "Żądanie jest za duże." }, 413);

  let body;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return jsonResponse({ error: "Żądanie jest za duże." }, 413);
    body = JSON.parse(raw);
  } catch {
    return jsonResponse({ error: "Nieprawidłowe dane logowania." }, 400);
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!username || !password || username.length > 128 || password.length > 1024) {
    return jsonResponse({ error: "Nieprawidłowy login lub hasło." }, 401);
  }

  const [usernameMatches, passwordMatches] = await Promise.all([
    fixedTimeSecretMatch(username, env.ADMIN_USERNAME),
    fixedTimeSecretMatch(password, env.ADMIN_PASSWORD)
  ]);
  if (!usernameMatches || !passwordMatches) {
    return jsonResponse({ error: "Nieprawidłowy login lub hasło." }, 401);
  }

  const cookie = await makeSessionCookie(env.ADMIN_USERNAME, env.SESSION_SECRET);
  return jsonResponse({ authenticated: true }, 200, { "Set-Cookie": cookie });
}

export async function onRequest({ request }) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Metoda niedozwolona." }, 405, { Allow: "POST" });
  }
  return jsonResponse({ error: "Metoda niedozwolona." }, 405, { Allow: "POST" });
}
