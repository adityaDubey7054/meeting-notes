const { GoogleGenerativeAI } = require("@google/generative-ai");

const extractJson = (text) => {
  const cleanedText = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const firstBrace = cleanedText.indexOf("{");
  const lastBrace = cleanedText.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("Gemini response did not contain valid JSON");
  }

  return cleanedText.slice(firstBrace, lastBrace + 1);
};

const analyzeTranscript = async (transcript) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
  });

  const prompt = `
You are an AI meeting notes assistant.

Analyze the following meeting transcript and return ONLY valid JSON.
Do not include markdown, code fences, comments, or extra explanation.

The JSON object must have exactly this shape:
{
  "title": "string",
  "summary": "string",
  "actionItems": [
    {
      "task": "string",
      "owner": "string",
      "deadline": "string"
    }
  ],
  "decisions": ["string"],
  "followUpEmail": "string",
  "tags": ["string"]
}

Rules:
- Use an empty array when there are no action items, decisions, or tags.
- Use "Unassigned" when an action item owner is unclear.
- Use "No deadline" when an action item deadline is unclear.
- Keep the follow-up email professional and ready to send.

Transcript:
${transcript}
`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();

  try {
    return JSON.parse(extractJson(responseText));
  } catch (error) {
    throw new Error(`Failed to parse Gemini JSON response: ${error.message}`);
  }
};

module.exports = {
  analyzeTranscript,
};
