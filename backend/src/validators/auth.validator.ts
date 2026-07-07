import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["developer", "client"])
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export function validateRegister(req: Request, res: Response, next: NextFunction) {
  try {
    registerSchema.parse(req.body);
    next();
  } catch (err: any) {
    res.status(400).json({ success: false, errors: err.errors || err.message });
  }
}

export function validateLogin(req: Request, res: Response, next: NextFunction) {
  try {
    loginSchema.parse(req.body);
    next();
  } catch (err: any) {
    res.status(400).json({ success: false, errors: err.errors || err.message });
  }
}
