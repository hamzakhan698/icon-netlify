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
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "concept is required (string)" }),
    };
  }

  try {
    const refined = await refinePrompt(concept);

    if (!refined) {
      throw new Error("refinePrompt() returned nothing. Check OpenAI key.");
    }

    const imageUrl = await generateIconImage(refined);

    if (!imageUrl) {
      throw new Error("generateIconImage() failed. Check Recraft key.");
    }

    const id =
      globalThis.crypto?.randomUUID?.() ??
      Math.random().toString(36).slice(2);

    const icon = {
      id,
      concept,
      refinedPrompt: refined,
      imageUrl,
      category,
      createdAt: new Date().toISOString(),
    };

    saveIcon(icon);

    return {
      statusCode: 200,
      body: JSON.stringify(icon),
    };
  } catch (e) {
    console.error("Icon generation error:", e);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Failed to generate icon",
        error: e.message || e.toString(),
      }),
    };
  }
}
