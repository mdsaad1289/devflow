import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ success: false, message: "Unauthorized" });
    const [, token] = header.split(" ");
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });
    const payload: any = verifyAccessToken(token);
    // attach user info to request
    (req as any).user = { id: payload.sub, role: payload.role };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
}
