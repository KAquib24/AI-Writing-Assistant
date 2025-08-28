import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Ensure your .env has OPENAI_API_KEY
});

export const generateAIResponse = async (prompt: string) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    });

    const aiResponse = completion.choices[0].message?.content || "No response";

    // Log the AI response to VS Code console
    console.log("✅ AI Response generated:", aiResponse);

    return aiResponse;
  } catch (error: any) {
    console.error("❌ OpenAI API error:", error);

    // Throw error so the route handler can handle it
    throw new Error(error.message || "Unknown OpenAI API error");
  }
};
