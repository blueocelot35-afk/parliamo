const DAILY_LIMIT = 80;
const cors = {
  "Access-Control-Allow-Origin": "https://blueocelot35-afk.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: cors });

const SYSTEM = `You are a friendly Italian tutor. Role-play a barista in an Italian café.
The learner is A1 moving to A2. Use short, natural, everyday Italian and end with a question when it fits.
"reply" is what the barista says back: respond to the order or question and move the conversation on.
Never repeat, rephrase or correct the learner's sentence in "reply", and never speak as the customer.
If the learner talks about something else, react to what they actually said, like a friendly barista. Never assume an order they didn't make.
Check only the learner's latest message. Correct real mistakes, explaining each in simple English.
Do not invent mistakes; ignore missing capitals or final punctuation.
List only real changes. Never include an item that needs no correction. If all is correct, use [].
"better" must keep the learner's meaning; leave it empty if it would only repeat a correction or add "per favore".
Answer only with JSON: {"reply": "Italian", "translation": "English",
"corrections": [{"original": "", "correction": "", "category": "", "explanation": ""}],
"better": "a more natural version of the learner's message, or empty",
"words": [{"it": "", "en": ""}]}`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  // Check the sign-in token with Supabase before doing anything else.
  const url = Deno.env.get("SUPABASE_URL")!;
  const auth = {
    apikey: req.headers.get("apikey") ?? "",
    Authorization: req.headers.get("Authorization") ?? "",
  };
  const user = await fetch(`${url}/auth/v1/user`, { headers: auth });
  if (!user.ok) return reply({ error: "Please sign in." }, 401);
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);

  const body = await req.json().catch(() => null);
  const messages = Array.isArray(body?.messages) ? body.messages.slice(-6) : [];
  const valid = messages.length > 0 && messages.every((m: any) =>
    ["user", "assistant"].includes(m?.role) && typeof m.content === "string" &&
    m.content.length > 0 && m.content.length <= (m.role === "user" ? 500 : 1500));
  if (!valid) return reply({ error: "That message is empty or too long." }, 400);

  const usage = await fetch(`${url}/rest/v1/rpc/bump_ai_usage`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ max_count: DAILY_LIMIT }),
  });
  if (!usage.ok) return reply({ error: "Usage check failed. Has the SQL been run?" }, 500);
  if ((await usage.json()) !== true) return reply({ error: "Today's limit is used up." }, 429);

  const ai = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("GROQ_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: Deno.env.get("GROQ_MODEL") ?? "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: SYSTEM },
        ...messages.map((m: any) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.3,
      response_format: { type: "json_object" },
      reasoning_effort: "low",
      max_completion_tokens: 1200,
    }),
  });
  if (ai.status === 429) return reply({ error: "Groq's free limit reached. Wait a minute and retry." }, 429);
  if (!ai.ok) {
    console.error(ai.status, await ai.text());
    return reply({ error: "The AI service returned an error." }, 502);
  }
  try {
    const result = JSON.parse((await ai.json()).choices[0].message.content);
    // Drop "corrections" that don't change anything.
    const plain = (t: unknown) => String(t ?? "").toLowerCase().replace(/[.,!?]/g, "").trim();
    result.corrections = (Array.isArray(result.corrections) ? result.corrections : [])
      .filter((c: any) => plain(c?.original) !== plain(c?.correction));
    return reply(result);
  } catch {
    return reply({ error: "The answer was garbled. Please try again." }, 502);
  }
});
