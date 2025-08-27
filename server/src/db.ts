// /config/db.ts
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = (process.env.MONGO_URI || "").trim();

    if (!mongoUri) {
      throw new Error("MongoDB URI is not defined in environment variables!");
    }

    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB connected successfully");
  } catch (error: any) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // stop server if DB connection fails
  }
};

export default connectDB;
