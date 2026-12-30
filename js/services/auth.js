import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";

const STORE = "parliamo-session";
let session = null;
try { session = JSON.parse(localStorage.getItem(STORE)); } catch { /* start signed out */ }

function save(value) {
  session = value;
  try {
    if (value) localStorage.setItem(STORE, JSON.stringify(value));
    else localStorage.removeItem(STORE);
  } catch { /* stays signed in until the page closes */ }
}

async function requestToken(type, body) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=${type}`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (!response.ok) {
    if (type === "refresh_token" && response.status < 500) save(null);
    throw new Error(data.msg || data.error_description || "Sign-in failed.");
  }
  data.expires_at = Math.floor(Date.now() / 1000) + data.expires_in;
  save(data);
}

export const isSignedIn = () => Boolean(session);
export const signIn = (email, password) => requestToken("password", { email, password });
export const signOut = () => save(null);

export async function getToken() {
  if (!session) throw new Error("Please sign in again.");
  if (session.expires_at - 60 < Date.now() / 1000) {
    await requestToken("refresh_token", { refresh_token: session.refresh_token });
  }
  return session.access_token;
}
