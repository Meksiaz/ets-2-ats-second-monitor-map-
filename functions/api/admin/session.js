import { jsonResponse, verifySession } from "../../_utils/auth.js";

export async function onRequestGet({ request, env }) {
  const session = await verifySession(request, env.SESSION_SECRET);
  if (!session) return jsonResponse({ authenticated: false }, 200);
  return jsonResponse({ authenticated: true, username: session.sub }, 200);
}

export async function onRequest({ request, env }) {
  if (request.method !== "GET") {
    return jsonResponse({ error: "Metoda niedozwolona." }, 405, { Allow: "GET" });
  }
  return onRequestGet({ request, env });
}
