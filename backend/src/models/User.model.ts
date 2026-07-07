import { Schema, model, Document, Types } from "mongoose";
import bcrypt from "bcrypt";

export type Role = "developer" | "client";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: Role;
  avatar?: string;
  clients?: Types.ObjectId[];
  projects?: Types.ObjectId[];
  emailVerified: boolean;
  verifyToken?: string | null;
  resetPasswordToken?: string | null;
  resetPasswordExpires?: Date | null;
  comparePassword(candidate: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["developer", "client"], required: true },
    avatar: { type: String },
    clients: [{ type: Schema.Types.ObjectId, ref: "Client" }],
    projects: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    emailVerified: { type: Boolean, default: false },
    verifyToken: { type: String, default: null },
    resetPasswordToken: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null }
  },
  { timestamps: true }
);

UserSchema.pre<IUser>("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = async function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

const UserModel = model<IUser>("User", UserSchema);
export default UserModel;
