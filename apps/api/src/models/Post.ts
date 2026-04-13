import mongoose, { InferSchemaType, Model } from "mongoose";

const postSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    platform: {
      type: String,
      enum: ["instagram", "x", "linkedin"],
      required: true,
      index: true
    },
    topic: { type: String, required: true },
    tone: { type: String, required: true },
    content: { type: String, required: true },
    hashtags: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["draft", "published", "scheduled", "failed"],
      default: "draft",
      index: true
    },
    socialAccountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SocialAccount"
    },
    publishedAt: { type: Date },
    analytics: {
      impressions: { type: Number, default: 0 },
      clicks: { type: Number, default: 0 },
      engagementRate: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

postSchema.index({ userId: 1, createdAt: -1 });

export type PostSchema = InferSchemaType<typeof postSchema>;
export type IPostDocument = mongoose.HydratedDocument<PostSchema>;
export const Post = (mongoose.models.Post as Model<IPostDocument>) || mongoose.model<IPostDocument>("Post", postSchema);
