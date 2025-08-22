import { getIcon } from "../lib/storage.js";

export async function handler(event, context) {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  const parts = (event.path || "").split("/");
  const id = parts[parts.length - 1];
  const icon = getIcon(id);
  if (!icon) return { statusCode: 404, body: JSON.stringify({ message: "Icon not found" }) };
  return { statusCode: 200, body: JSON.stringify(icon) };
}
