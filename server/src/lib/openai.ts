import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// Ensure API key exists
if (!process.env.OPENAI_API_KEY) {
  throw new Error("The OPENAI_API_KEY environment variable is missing in .env!");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateAIResponse = async (prompt: string) => {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a helpful AI writing assistant." },
      { role: "user", content: prompt },
    ],
  });

  return completion.choices[0].message?.content || "No response";
};
