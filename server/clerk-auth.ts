import { verifyToken } from "@clerk/backend";
import type { Request, Response, NextFunction } from "express";

// Clerk-based authentication. The frontend sends the Clerk session JWT as a
// Bearer token; we verify it here using the Clerk secret key.
export interface AuthedRequest extends Request {
  clerkUserId?: string;
}

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

export async function requireAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  try {
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
    });
    req.clerkUserId = payload.sub;
    next();
  } catch (error) {
    console.error("Clerk token verification failed:", error);
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}
