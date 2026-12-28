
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
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        })
      }
    );

    const responseText = await response.text();
    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      result = {};
    }

    if (!response.ok) {
      console.error("Gemini API error:", response.status, result);

      return res.status(502).json({
        error: result.error?.message ||
          `Gemini request failed (${response.status}).`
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
}
ssss