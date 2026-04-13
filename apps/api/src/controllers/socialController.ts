import { Request, Response } from "express";
import { AppError } from "../lib/AppError";
import { successResponse } from "../lib/ApiResponse";
import { env } from "../config/env";
import { OAuthSession } from "../models/OAuthSession";
import { SocialAccount } from "../models/SocialAccount";
import { User } from "../models/User";
import { createAuthorizationRequest, resolveOAuthAccount } from "../services/socialOauthService";
import { getOrCreateUsage } from "../services/usageService";
import { encryptSecret } from "../utils/crypto";

export const listSocialAccounts = async (req: Request, res: Response) => {
  const accounts = await SocialAccount.find({ userId: req.user!.id }).sort({ createdAt: -1 });
  res.json(successResponse({ accounts }, "Connected accounts loaded"));
};

export const connectSocialAccount = async (req: Request, res: Response) => {
  const account = await SocialAccount.create({
    userId: req.user!.id,
    ...req.body
  });

  const usage = await getOrCreateUsage(req.user!);
  usage.connectedAccounts = await SocialAccount.countDocuments({ userId: req.user!.id });
  await usage.save();

  res.status(201).json(successResponse({ account }, "Social account connected"));
};

const isSupportedPlatform = (value: string): value is "instagram" | "x" | "linkedin" =>
  value === "instagram" || value === "x" || value === "linkedin";

export const startOAuthConnection = async (req: Request, res: Response) => {
  const platform = String(req.params.platform ?? "");
  if (!isSupportedPlatform(platform)) {
    throw new AppError(400, "INVALID_PLATFORM", "Unsupported social platform");
  }

  const authRequest = createAuthorizationRequest(platform);
  await OAuthSession.create({
    userId: req.user!.id,
    platform,
    state: authRequest.state,
    codeVerifier: authRequest.codeVerifier ?? "",
    expiresAt: new Date(Date.now() + 10 * 60 * 1000)
  });

  res.json(successResponse({ authorizationUrl: authRequest.authorizationUrl }, "OAuth session created"));
};

export const handleOAuthCallback = async (req: Request, res: Response) => {
  const platform = String(req.params.platform ?? "");
  const code = String(req.query.code ?? "");
  const state = String(req.query.state ?? "");
  const error = typeof req.query.error === "string" ? req.query.error : "";

  if (!isSupportedPlatform(platform)) {
    throw new AppError(400, "INVALID_PLATFORM", "Unsupported social platform");
  }

  if (error) {
    return res.redirect(`${env.CLIENT_URL}/settings?socialConnect=error&platform=${platform}`);
  }

  const session = await OAuthSession.findOne({ state, platform });
  if (!session || session.expiresAt.getTime() < Date.now()) {
    throw new AppError(400, "INVALID_OAUTH_STATE", "OAuth session expired or is invalid");
  }

  try {
    const resolved = await resolveOAuthAccount(platform, code, session.codeVerifier || undefined);
    await SocialAccount.findOneAndUpdate(
      { userId: session.userId, platform, externalAccountId: resolved.profile.externalAccountId },
      {
        userId: session.userId,
        platform,
        username: resolved.profile.username,
        externalAccountId: resolved.profile.externalAccountId,
        accessToken: encryptSecret(resolved.accessToken),
        refreshToken: encryptSecret(resolved.refreshToken ?? ""),
        profileImageUrl: resolved.profile.profileImageUrl ?? "",
        status: "connected",
        metadata: {
          followers: resolved.profile.followers ?? 0,
          lastSyncAt: new Date()
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const user = await User.findById(session.userId);
    if (user) {
      const usage = await getOrCreateUsage(user);
      usage.connectedAccounts = await SocialAccount.countDocuments({ userId: session.userId });
      await usage.save();
    }

    await OAuthSession.deleteOne({ _id: session._id });
    return res.redirect(`${env.CLIENT_URL}/settings?socialConnect=success&platform=${platform}`);
  } catch (callbackError) {
    await OAuthSession.deleteOne({ _id: session._id });
    const message =
      callbackError instanceof Error ? encodeURIComponent(callbackError.message) : encodeURIComponent("Social connection failed");
    return res.redirect(`${env.CLIENT_URL}/settings?socialConnect=error&platform=${platform}&message=${message}`);
  }
};
