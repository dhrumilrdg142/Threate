import mongoose, { InferSchemaType, Model } from "mongoose";

const socialAccountSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    platform: {
      type: String,
      enum: ["instagram", "x", "linkedin"],
      required: true,
      index: true
    },
    username: { type: String, required: true },
    externalAccountId: { type: String, required: true },
    accessToken: { type: String, default: "" },
    refreshToken: { type: String, default: "" },
    status: {
      type: String,
      enum: ["connected", "expired", "error"],
      default: "connected"
    },
    profileImageUrl: { type: String, default: "" },
    metadata: {
      followers: { type: Number, default: 0 },
      lastSyncAt: { type: Date }
    }
  },
  { timestamps: true }
);

socialAccountSchema.index({ userId: 1, platform: 1, externalAccountId: 1 }, { unique: true });

export type SocialAccountSchema = InferSchemaType<typeof socialAccountSchema>;
export type ISocialAccountDocument = mongoose.HydratedDocument<SocialAccountSchema>;
export const SocialAccount =
  (mongoose.models.SocialAccount as Model<ISocialAccountDocument>) ||
  mongoose.model<ISocialAccountDocument>("SocialAccount", socialAccountSchema);
