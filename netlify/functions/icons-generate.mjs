import { parseBody } from "../lib/utils.js";
import { refinePrompt } from "../lib/openai.js";
import { generateIconImage } from "../lib/recraft.js";
import { saveIcon } from "../lib/storage.js";

export async function handler(event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  const { concept, category = "general" } = parseBody(event);
  if (!concept || typeof concept !== "string") {
    return { statusCode: 400, body: JSON.stringify({ message: "concept is required (string)" }) };
  }
  try {
    const refined = await refinePrompt(concept);
    const imageUrl = await generateIconImage(refined);
    const id = (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2));
    const icon = { id, concept, refinedPrompt: refined, imageUrl, category, createdAt: new Date().toISOString() };
    saveIcon(icon);
    return { statusCode: 200, body: JSON.stringify(icon) };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, body: JSON.stringify({ message: "Failed to generate icon" }) };
  }
}
