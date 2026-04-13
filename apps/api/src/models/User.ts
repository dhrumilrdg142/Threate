import mongoose, { InferSchemaType, Model } from "mongoose";
import bcrypt from "bcryptjs";
import { env } from "../config/env";
import { PlanName } from "../constants/plans";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, minlength: 8, select: false },
    avatarUrl: { type: String },
    plan: {
      type: String,
      enum: ["starter", "growth", "scale"],
      default: env.DEFAULT_PLAN as PlanName
    },
    oauthProviders: {
      googleId: { type: String }
    },
    profile: {
      timezone: { type: String, default: "UTC" },
      company: { type: String, default: "" },
      bio: { type: String, default: "" }
    },
    apiKeys: {
      groqApiKeyEncrypted: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) {
    next();
    return;
  }

  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

export type UserSchema = InferSchemaType<typeof userSchema>;
export interface IUserDocument extends mongoose.HydratedDocument<UserSchema> {
  comparePassword(candidate: string): Promise<boolean>;
}
export const User = (mongoose.models.User as Model<IUserDocument>) || mongoose.model<IUserDocument>("User", userSchema);
