import { clearSessionCookie, jsonResponse, verifySession } from "../../_utils/auth.js";

export async function onRequestPost({ request, env }) {
  const authenticated = await verifySession(request, env.SESSION_SECRET);
  return jsonResponse(
    { authenticated: true },
    200,
    { "Set-Cookie": clearSessionCookie() }
  );
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    const authenticated = await verifySession(request, env.SESSION_SECRET);
    return jsonResponse(
      { error: "Metoda niedozwolona." },
      405,
      { Allow: "POST", ...(authenticated ? {} : {}) }
    );
  }
  return onRequestPost({ request, env });
}
