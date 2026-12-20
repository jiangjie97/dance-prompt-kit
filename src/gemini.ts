/**
 * Optional AI part: ask Gemini to invent one new dance move for a theme.
 *
 * Uses the Gemini REST API with plain `fetch` — no extra SDK.
 * The API key is never hard-coded: read it from the `GEMINI_API_KEY`
 * environment variable and pass it in.
 */

export interface InventedMove {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  beat: string;
}

const MODEL = "gemini-2.0-flash";

/** Extract the first JSON object from a model reply. */
function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error(`Gemini did not return JSON: ${text.slice(0, 200)}`);
  }
  return JSON.parse(text.slice(start, end + 1));
}

export async function inventMove(apiKey: string, theme: string): Promise<InventedMove> {
  const instruction =
    `Invent one original short dance move for a 10-second vertical AI dance video, theme: "${theme}". ` +
    `The dancer is a young woman with black long curly hair in a warm living room. ` +
    `Reply with JSON only, no markdown, no extra text, using exactly these keys: ` +
    `id (kebab-case, e.g. "moonlight-spin"), nameZh (Chinese name ending with 舞), nameEn (English name ending with "dance"), ` +
    `descriptionZh (one sentence in Chinese describing what the dancer does), ` +
    `descriptionEn (one sentence in English describing what the dancer does), ` +
    `beat (music feel, e.g. "upbeat pop").`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: instruction }] }],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${body.slice(0, 300)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  const parsed = extractJson(text) as Record<string, unknown>;
  for (const key of ["id", "nameZh", "nameEn", "descriptionZh", "descriptionEn", "beat"]) {
    if (typeof parsed[key] !== "string" || !(parsed[key] as string).trim()) {
      throw new Error(`Gemini response is missing a valid "${key}" field.`);
    }
  }
  return parsed as unknown as InventedMove;
}
