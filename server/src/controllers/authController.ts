// src/controllers/authController.ts
import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User, { IUser } from "../models/Users"; // make sure this path is correct
import { generateToken } from "../utils/generateToken";
import mongoose from "mongoose";

// Helper to safely get string id
const getUserId = (user: IUser): string => {
  if (user._id instanceof mongoose.Types.ObjectId) {
    return user._id.toHexString();
  }
  return String(user._id);
};

// Register User
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({ email, password: hashedPassword });

    const userId = getUserId(user);

    res.status(201).json({
      id: userId,
      email: user.email,
      token: generateToken(userId),
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// Login User
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const userId = getUserId(user);

    res.json({
      id: userId,
      email: user.email,
      token: generateToken(userId),
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
