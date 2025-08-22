import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const ICON_SYSTEM_PROMPT = `You are an expert icon designer + creative director.
Guidelines:
- Flat, minimal, vector-style
- Clear, simple, instantly understandable
- Professional but creative
- Strong metaphors
- Monochrome or limited palette
Output: short prompt to generate a single icon image.`;

export async function refinePrompt(concept) {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: ICON_SYSTEM_PROMPT },
      { role: "user", content: `Concept: ${concept}` }
    ],
    temperature: 0.7
  });
  return res.choices?.[0]?.message?.content?.trim() || concept;
}
