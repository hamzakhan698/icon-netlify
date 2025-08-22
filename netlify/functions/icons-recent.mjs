import { getRecentIcons, getIconsByCategory } from "../lib/storage.js";

export async function handler(event, context) {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  const url = new URL(event.rawUrl);
  const category = url.searchParams.get("category");
  const items = category ? getIconsByCategory(category) : getRecentIcons(20);
  return { statusCode: 200, body: JSON.stringify(items) };
}
