import { logger } from "../lib/logger";
import { ISocialAccountDocument } from "../models/SocialAccount";
import { decryptSecret } from "../utils/crypto";

export const publishToPlatform = async (account: ISocialAccountDocument, content: string) => {
  const accessToken = decryptSecret(account.accessToken);
  logger.info({ platform: account.platform, accountId: account.id }, "Publishing post with mocked provider");
  logger.debug({ hasAccessToken: Boolean(accessToken) }, "Resolved provider token for publish job");

  return {
    externalPostId: `mock_${account.platform}_${Date.now()}`,
    status: "published",
    content
  };
};
