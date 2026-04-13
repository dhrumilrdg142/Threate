import { Request, Response } from "express";
import { successResponse } from "../lib/ApiResponse";

export const getSettings = async (req: Request, res: Response) => {
  const groqConfigured = Boolean(req.user?.apiKeys?.groqApiKeyEncrypted);

  res.json(
    successResponse(
      {
        user: req.user,
        integrations: {
          groqConfigured
        }
      },
      "Settings loaded"
    )
  );
};

export const updateSettings = async (req: Request, res: Response) => {
  const user = req.user!;
  user.profile = user.profile ?? { timezone: "UTC", company: "", bio: "" };
  user.apiKeys = user.apiKeys ?? { groqApiKeyEncrypted: "" };

  if (req.body.name) user.name = req.body.name;
  if (req.body.company !== undefined) user.profile.company = req.body.company;
  if (req.body.bio !== undefined) user.profile.bio = req.body.bio;
  if (req.body.timezone) user.profile.timezone = req.body.timezone;
  if (req.body.groqApiKeyEncrypted !== undefined) user.apiKeys.groqApiKeyEncrypted = req.body.groqApiKeyEncrypted;

  await user.save();

  res.json(successResponse({ user }, "Settings updated"));
};
