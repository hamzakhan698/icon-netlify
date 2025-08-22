export async function generateIconImage(prompt) {
  const apiKey = process.env.RECRAFT_API_KEY;
  if (!apiKey) throw new Error("Missing RECRAFT_API_KEY");

  const response = await fetch("https://api.recraft.ai/v1/images/generations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt,
      size: "512x512",
      n: 1
    })
  });

  if (!response.ok) {
    const t = await response.text();
    throw new Error(`Recraft API error ${response.status}: ${t}`);
  }

  const data = await response.json();
  const url = data?.data?.[0]?.url;
  if (!url) throw new Error("Recraft did not return an image URL");
  return url;
}
