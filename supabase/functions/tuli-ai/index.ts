import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = (Deno.env.get("TULI_AI_ALLOWED_ORIGINS") ??
  "https://tiliapp.vercel.app,http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map((origin) => origin.trim());

const requestTimes = new Map<string, number[]>();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
) {
  const headers = new Headers({
    "Content-Type": "application/json",
    "Vary": "Origin",
  });
  if (origin && allowedOrigins.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  if (request.method === "OPTIONS") {
    if (origin && !allowedOrigins.includes(origin)) {
      return new Response("Origin not allowed", { status: 403 });
    }
    const headers = new Headers();
    if (origin) {
      headers.set("Access-Control-Allow-Origin", origin);
      headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
      headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
      headers.set("Vary", "Origin");
    }
    return new Response(null, { status: 204, headers });
  }
  if (origin && !allowedOrigins.includes(origin)) {
    return jsonResponse({ error: "המקור אינו מורשה." }, 403, origin);
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "שיטת הבקשה אינה נתמכת." }, 405, origin);
  }

  const authorization = request.headers.get("Authorization");
  const token = authorization?.replace(/^Bearer\s+/i, "");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!token || !supabaseUrl || !supabaseAnonKey) {
    return jsonResponse({ error: "יש להתחבר לחשבון כדי להשתמש בטולי AI." }, 401, origin);
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return jsonResponse({ error: "פג תוקף ההתחברות. התחברו מחדש ונסו שוב." }, 401, origin);
  }

  const now = Date.now();
  const recentRequests = (requestTimes.get(user.id) ?? []).filter((time) => now - time < 60_000);
  if (recentRequests.length >= 10) {
    return jsonResponse({ error: "נשלחו יותר מדי הודעות. נסו שוב בעוד דקה." }, 429, origin);
  }
  requestTimes.set(user.id, [...recentRequests, now]);

  let payload: { messages?: unknown };
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "תוכן הבקשה אינו תקין." }, 400, origin);
  }

  if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > 12) {
    return jsonResponse({ error: "אפשר לשלוח עד 12 הודעות בשיחה." }, 400, origin);
  }
  const messages = payload.messages;
  const validMessages = messages.every((message) =>
    typeof message === "object" &&
    message !== null &&
    ("role" in message) &&
    ("text" in message) &&
    ((message as { role: unknown }).role === "user" || (message as { role: unknown }).role === "model") &&
    typeof (message as { text: unknown }).text === "string" &&
    ((message as { text: string }).text.trim().length > 0) &&
    ((message as { text: string }).text.length <= 1000)
  );
  if (!validMessages) {
    return jsonResponse({ error: "ההודעות אינן תקינות או ארוכות מדי." }, 400, origin);
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return jsonResponse({ error: "טולי AI עדיין לא הוגדרה. יש להגדיר מפתח Gemini בשרת." }, 503, origin);
  }

  const contents = messages.map((message) => {
    const item = message as { role: "user" | "model"; text: string };
    return { role: item.role, parts: [{ text: item.text.trim() }] };
  });
  const model = Deno.env.get("GEMINI_MODEL") ?? "gemini-3.8-flash";
  const requestBody = JSON.stringify({
    systemInstruction: {
      parts: [{
        text: "את טולי, עוזרת ידידותית באתר Tili הישראלי. עני בעברית ברורה ותמציתית. עזרי לתכנן בילוי כשר, למצוא מסעדות, טיולים, אטרקציות וקופונים. אל תמציאי פרטי עסק, שעות פתיחה, כשרות או זמינות; כשאין מידע ודאי, אמרי זאת והפני לבדיקה מול העסק. אל תבקשי פרטים אישיים רגישים.",
      }],
    },
    contents,
    generationConfig: { temperature: 0.6, maxOutputTokens: 500 },
  });
  const requestModel = (modelName: string) => {
    const endpoint = new URL(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`,
    );
    endpoint.searchParams.set("key", apiKey);
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: requestBody,
      signal: AbortSignal.timeout(25_000),
    });
  };

  let geminiResponse: Response;
  try {
    geminiResponse = await requestModel(model);
    if (geminiResponse.status === 503 && model !== "gemini-3.5-flash-lite") {
      console.warn("Gemini primary model unavailable; trying Flash-Lite fallback.");
      geminiResponse = await requestModel("gemini-3.5-flash-lite");
    }
  } catch (error) {
    console.error("Gemini request failed:", error instanceof Error ? error.name : "unknown");
    return jsonResponse({ error: "לא הצלחנו להתחבר ל-Gemini כרגע. נסו שוב." }, 502, origin);
  }

  if (!geminiResponse.ok) {
    console.error("Gemini returned HTTP status:", geminiResponse.status);
    if (geminiResponse.status === 429) {
      return jsonResponse({ error: "הגענו למגבלת השימוש הזמנית של Gemini. נסו שוב מאוחר יותר." }, 429, origin);
    }
    if (geminiResponse.status === 400) {
      return jsonResponse({
        error: "Gemini דחה את הבקשה (שגיאה 400). נסו שוב, ואם התקלה נמשכת יש לבדוק את הגדרות הפונקציה.",
      }, 502, origin);
    }
    if ([401, 403].includes(geminiResponse.status)) {
      return jsonResponse({
        error: "מפתח Gemini נדחה או שאין לו הרשאה. בדקו שהמפתח נוצר ב-Google AI Studio וש-GEMINI_API_KEY הוגדר נכון ב-Supabase.",
      }, 502, origin);
    }
    if (geminiResponse.status === 404) {
      return jsonResponse({
        error: "מודל Gemini שהוגדר אינו זמין. יש לבדוק את הגדרת GEMINI_MODEL ב-Supabase.",
      }, 502, origin);
    }
    if (geminiResponse.status >= 500) {
      return jsonResponse({
        error: `שירות Gemini אינו זמין כרגע (שגיאה ${geminiResponse.status}). נסו שוב בעוד כמה דקות.`,
      }, 502, origin);
    }
    return jsonResponse({
      error: `Gemini החזיר שגיאה לא צפויה (${geminiResponse.status}).`,
    }, 502, origin);
  }

  let result: {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  try {
    result = await geminiResponse.json();
  } catch (error) {
    console.error("Gemini returned invalid JSON:", error instanceof Error ? error.name : "unknown");
    return jsonResponse({ error: "Gemini החזיר תשובה לא תקינה. נסו שוב בעוד רגע." }, 502, origin);
  }
  const text = result?.candidates?.[0]?.content?.parts
    ?.map((part: { text?: string }) => part.text ?? "")
    .join("")
    .trim();
  if (!text) {
    return jsonResponse({ error: "Gemini לא החזיר תשובה. נסו לנסח מחדש." }, 502, origin);
  }
  return jsonResponse({ text }, 200, origin);
});
