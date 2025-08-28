import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  id: string;
}

export interface AuthRequest extends Request {
  user?: string;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;

  console.log("Incoming headers:", req.headers);

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      console.log("Token received:", token);

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "supersecret123"
      ) as JwtPayload;

      console.log("Decoded JWT:", decoded);

      req.user = decoded.id;
      next();
    } catch (error) {
      console.error("JWT verification error:", error);
      return res.status(401).json({ message: "Not authorized, token invalid" });
    }
  } else {
    console.warn("No Authorization header or it doesn't start with Bearer");
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};
