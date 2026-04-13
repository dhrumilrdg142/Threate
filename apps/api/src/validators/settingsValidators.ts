import { z } from "zod";

export const updateSettingsSchema = z.object({
  name: z.string().min(2).optional(),
  company: z.string().optional(),
  bio: z.string().optional(),
  timezone: z.string().optional(),
  groqApiKeyEncrypted: z.string().optional()
});
