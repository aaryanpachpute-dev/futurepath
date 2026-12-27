
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const { prompt } = req.body || {};

    if (!apiKey) {
      return res.status(500).json({
        error: "API key is not configured."
      });
    }

    if (
      typeof prompt !== "string" ||
      !prompt.trim() ||
      prompt.length > 5000
    ) {
      return res.status(400).json({
        error: "Please enter a valid prompt."
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
  const errorDetails = await response.text();

  return res.status(502).json({
    error: "Gemini error: " + errorDetails
  });
}

    const answer = result.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("");

    if (!answer) {
      return res.status(502).json({
        error: "No answer was generated."
      });
    }

    return res.status(200).json({ answer });

 } catch (error) {
  console.error("FuturePath API error:", error);

  return res.status(500).json({
    error: "Server error. Please try again."
  });
}
