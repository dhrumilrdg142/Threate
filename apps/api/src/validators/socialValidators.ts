import { z } from "zod";

export const connectSocialSchema = z.object({
  platform: z.enum(["instagram", "x", "linkedin"]),
  username: z.string().min(2),
  externalAccountId: z.string().min(2),
  accessToken: z.string().optional(),
  refreshToken: z.string().optional(),
  profileImageUrl: z.string().url().optional()
});
