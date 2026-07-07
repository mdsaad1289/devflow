import { Schema, model, Document } from "mongoose";

export interface IRefreshToken extends Document {
  user: any;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  revokedAt?: Date | null;
}

const RefreshTokenSchema = new Schema<IRefreshToken>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    token: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

const RefreshTokenModel = model<IRefreshToken>("RefreshToken", RefreshTokenSchema);
export default RefreshTokenModel;
