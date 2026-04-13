import mongoose, { InferSchemaType, Model } from "mongoose";

const usageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    month: { type: String, required: true, index: true },
    aiGenerations: { type: Number, default: 0 },
    scheduledPosts: { type: Number, default: 0 },
    publishedPosts: { type: Number, default: 0 },
    connectedAccounts: { type: Number, default: 0 }
  },
  { timestamps: true }
);

usageSchema.index({ userId: 1, month: 1 }, { unique: true });

export type UsageSchema = InferSchemaType<typeof usageSchema>;
export type IUsageDocument = mongoose.HydratedDocument<UsageSchema>;
export const Usage = (mongoose.models.Usage as Model<IUsageDocument>) || mongoose.model<IUsageDocument>("Usage", usageSchema);
