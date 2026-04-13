import Groq from "groq-sdk";
import { env } from "../config/env";

const client = new Groq({ apiKey: env.GROQ_API_KEY });

interface GenerateSocialPostInput {
  topic: string;
  tone: string;
  platform: "instagram" | "x" | "linkedin";
  callToAction?: string;
}

export const generateSocialPost = async (input: GenerateSocialPostInput) => {
  const prompt = `
You are an expert social media strategist.
Generate a ${input.platform} post about "${input.topic}" in a ${input.tone} tone.
Return JSON with:
- content: main post copy
- hashtags: string[]
- optimizationNotes: string[]
- suggestedPublishTime: short string
${input.callToAction ? `Include this CTA naturally: ${input.callToAction}` : ""}
`;

  const response = await client.chat.completions.create({
    model: env.GROQ_MODEL,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }]
  });

  return JSON.parse(response.choices[0]?.message?.content ?? "{}");
};
