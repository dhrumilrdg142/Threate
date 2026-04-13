import { z } from "zod";

export const generatePostSchema = z.object({
  topic: z.string().min(3),
  tone: z.enum(["professional", "witty", "bold", "educational", "friendly"]),
  platform: z.enum(["instagram", "x", "linkedin"]),
  callToAction: z.string().max(120).optional()
});

export const schedulePostSchema = z.object({
  postId: z.string().min(1),
  socialAccountId: z.string().min(1),
  scheduledFor: z.string().datetime()
});
