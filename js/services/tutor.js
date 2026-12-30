import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";
import { getToken } from "./auth.js";

export async function askTutor(messages) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/tutor`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${await getToken()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ messages })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `The tutor couldn't answer (${response.status}).`);
  return data;
}
