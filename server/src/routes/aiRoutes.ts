import express from "express";
import { protect } from "../middleware/authMiddleware";
import { generateAIResponse } from "../lib/openai";

const router = express.Router();

router.post("/generate", protect, async (req, res) => {
  const { prompt } = req.body;

  console.log("Incoming headers:", req.headers);
  console.log("Token received:", req.headers.authorization?.split(" ")[1]);
  console.log("Prompt received:", prompt);

  try {
    const response = await generateAIResponse(prompt);

    // Log the response again before sending to frontend
    console.log("Sending response to frontend:", response);

    res.status(200).json({ response });
  } catch (error) {
    console.error("❌ Error generating AI response:", error);
    res.status(500).json({
      message: "AI generation failed",
      error,
    });
  }
});

export default router;
