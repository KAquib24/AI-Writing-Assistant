// src/routes/historyRoutes.ts
import express from "express";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// Example: GET /api/history - fetch user history
router.get("/", protect, async (req: any, res) => {
  try {
    // For now just mock history, later replace with DB logic
    const mockHistory = [
      { id: 1, action: "Logged in", date: new Date() },
      { id: 2, action: "Analyzed risk", date: new Date() },
      { id: 3, action: "Updated profile", date: new Date() },
    ];

    res.json({ userId: req.user, history: mockHistory });
  } catch (error) {
    res.status(500).json({ message: "Error fetching history" });
  }
});

export default router;
