const SUPABASE_URL = "https://ijdkxwpksgwfnlxhzsyj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_B_tBK7COFAP4N0dTPA2nNw_9JffdQfc";
function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers });
  res.end(JSON.stringify(body));
}
export default async function handler(req, res) {
  if (req.method === "DELETE") {
    return send(res, 200, { ok: true }, { "Set-Cookie": "kamil_admin_session=; HttpOnly; Secure; SameSite=Strict; Path=/admin; Max-Age=0" });
  }
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" }, { Allow: "POST, DELETE" });
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token || token.length > 8192) return send(res, 401, { error: "Sign in required" });
  try {
    const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + token }
    });
    if (!response.ok) return send(res, 401, { error: "Your session is invalid. Please sign in again." });
    const user = await response.json();
    if (user.app_metadata?.role !== "admin") return send(res, 403, { error: "Administrator access is required." });
    return send(res, 200, { ok: true }, {
      "Set-Cookie": "kamil_admin_session=" + encodeURIComponent(token) + "; HttpOnly; Secure; SameSite=Strict; Path=/admin; Max-Age=3600"
    });
  } catch {
    return send(res, 503, { error: "Could not verify the administrator session. Please try again." });
  }
}
