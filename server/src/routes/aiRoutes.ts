import express from "express";
import { generateAIResponse } from "../lib/openai";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/generate", protect, async (req, res) => {
  try {
    console.log("Incoming body:", req.body); // Debug

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const aiResponse = await generateAIResponse(prompt);
    res.json({ response: aiResponse });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "AI generation failed", error: error.message });
  }
});

export default router;
