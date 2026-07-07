import UserModel from "../models/User.model";
import RefreshTokenModel from "../models/RefreshToken.model";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";
import { Types } from "mongoose";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  role: "developer" | "client";
}) {
  const existing = await UserModel.findOne({ email: data.email });
  if (existing) throw new Error("Email already in use");
  const user = new UserModel(data);
  await user.save();
  return user;
}

export async function loginUser(email: string, password: string) {
  const user = await UserModel.findOne({ email });
  if (!user) throw new Error("Invalid credentials");
  const match = await user.comparePassword(password);
  if (!match) throw new Error("Invalid credentials");

  const accessToken = signAccessToken({ sub: user._id.toString(), role: user.role });
  const refreshToken = signRefreshToken({ sub: user._id.toString() });

  // store refresh token in DB
  const rtDoc = await RefreshTokenModel.create({
    user: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000)
  });

  return { user, accessToken, refreshToken: rtDoc.token };
}

export async function rotateRefreshToken(token: string) {
  // verify refresh token
  const payload: any = verifyRefreshToken(token) as any;
  const userId = payload.sub;
  const stored = await RefreshTokenModel.findOne({ token, revokedAt: null });
  if (!stored) throw new Error("Invalid refresh token");

  // revoke existing
  stored.revokedAt = new Date();
  await stored.save();

  // issue new tokens
  const accessToken = signAccessToken({ sub: userId });
  const refreshToken = signRefreshToken({ sub: userId });

  await RefreshTokenModel.create({
    user: new Types.ObjectId(userId),
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000)
  });

  return { accessToken, refreshToken };
}

export async function revokeRefreshToken(token: string) {
  const item = await RefreshTokenModel.findOne({ token });
  if (!item) return;
  item.revokedAt = new Date();
  await item.save();
}
