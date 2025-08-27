// server.ts
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db";
import authRoutes from "./routes/authRoutes";
import aiRoutes from "./routes/aiRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(express.json()); // parse JSON bodies
app.use(cors());         // enable CORS

// ✅ Routes
app.use("/api/auth", authRoutes); // auth routes
app.use("/api/ai", aiRoutes);     // AI generation routes

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Connect to MongoDB then start the server
connectDB()
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to start server:", err);
    process.exit(1); // stop process if DB connection fails
  });
