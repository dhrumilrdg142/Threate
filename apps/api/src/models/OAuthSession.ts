import mongoose, { InferSchemaType, Model } from "mongoose";

const oauthSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    platform: {
      type: String,
      enum: ["instagram", "x", "linkedin"],
      required: true,
      index: true
    },
    state: { type: String, required: true, unique: true, index: true },
    codeVerifier: { type: String, default: "" },
    expiresAt: { type: Date, required: true, index: true }
  },
  { timestamps: true }
);

oauthSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type OAuthSessionSchema = InferSchemaType<typeof oauthSessionSchema>;
export type IOAuthSessionDocument = mongoose.HydratedDocument<OAuthSessionSchema>;
export const OAuthSession =
  (mongoose.models.OAuthSession as Model<IOAuthSessionDocument>) ||
  mongoose.model<IOAuthSessionDocument>("OAuthSession", oauthSessionSchema);
