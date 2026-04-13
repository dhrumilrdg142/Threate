import mongoose, { InferSchemaType, Model } from "mongoose";

const scheduledPostSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true, index: true },
    socialAccountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SocialAccount",
      required: true
    },
    scheduledFor: { type: Date, required: true, index: true },
    status: {
      type: String,
      enum: ["queued", "processing", "published", "failed", "cancelled"],
      default: "queued",
      index: true
    },
    retryCount: { type: Number, default: 0 },
    lastError: { type: String, default: "" }
  },
  { timestamps: true }
);

scheduledPostSchema.index({ status: 1, scheduledFor: 1 });

export type ScheduledPostSchema = InferSchemaType<typeof scheduledPostSchema>;
export type IScheduledPostDocument = mongoose.HydratedDocument<ScheduledPostSchema>;
export const ScheduledPost =
  (mongoose.models.ScheduledPost as Model<IScheduledPostDocument>) ||
  mongoose.model<IScheduledPostDocument>("ScheduledPost", scheduledPostSchema);
