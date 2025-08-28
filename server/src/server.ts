// src/server.ts
import path from "path";
import dotenv from "dotenv";

// ✅ Load .env from server root
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./db";
import authRoutes from "./routes/authRoutes";
import aiRoutes from "./routes/aiRoutes";
import historyRoutes from "./routes/historyRoutes";

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/history", historyRoutes);

// ✅ Health check
app.get("/", (req, res) => {
  res.json({ message: "✅ API is running..." });
});

// ✅ Connect to MongoDB and start server
connectDB()
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  });
