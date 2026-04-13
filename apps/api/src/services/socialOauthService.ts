import axios from "axios";
import { env } from "../config/env";
import { AppError } from "../lib/AppError";
import { createCodeChallenge, createRandomString } from "../utils/oauth";

type SupportedPlatform = "linkedin" | "x" | "instagram";

interface OAuthStartResult {
  authorizationUrl: string;
  state: string;
  codeVerifier?: string;
}

interface ResolvedAccountProfile {
  externalAccountId: string;
  username: string;
  profileImageUrl?: string;
  followers?: number;
}

const ensureProviderConfig = (platform: SupportedPlatform) => {
  if (platform === "linkedin") {
    if (!env.LINKEDIN_CLIENT_ID || !env.LINKEDIN_CLIENT_SECRET || !env.LINKEDIN_REDIRECT_URI) {
      throw new AppError(400, "PROVIDER_NOT_CONFIGURED", "LinkedIn OAuth is not configured yet.");
    }
  }

  if (platform === "x") {
    if (!env.X_CLIENT_ID || !env.X_REDIRECT_URI) {
      throw new AppError(400, "PROVIDER_NOT_CONFIGURED", "X OAuth is not configured yet.");
    }
  }

  if (platform === "instagram") {
    if (!env.FACEBOOK_APP_ID || !env.FACEBOOK_APP_SECRET || !env.FACEBOOK_REDIRECT_URI) {
      throw new AppError(400, "PROVIDER_NOT_CONFIGURED", "Instagram OAuth is not configured yet.");
    }
  }
};

export const createAuthorizationRequest = (platform: SupportedPlatform): OAuthStartResult => {
  ensureProviderConfig(platform);

  const state = createRandomString(24);

  if (platform === "linkedin") {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: env.LINKEDIN_CLIENT_ID!,
      redirect_uri: env.LINKEDIN_REDIRECT_URI!,
      state,
      scope: "openid profile email"
    });

    return {
      authorizationUrl: `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`,
      state
    };
  }

  if (platform === "x") {
    const codeVerifier = createRandomString(48);
    const codeChallenge = createCodeChallenge(codeVerifier);
    const params = new URLSearchParams({
      response_type: "code",
      client_id: env.X_CLIENT_ID!,
      redirect_uri: env.X_REDIRECT_URI!,
      scope: "tweet.read users.read offline.access",
      state,
      code_challenge: codeChallenge,
      code_challenge_method: "S256"
    });

    return {
      authorizationUrl: `https://x.com/i/oauth2/authorize?${params.toString()}`,
      state,
      codeVerifier
    };
  }

  const params = new URLSearchParams({
    client_id: env.FACEBOOK_APP_ID!,
    redirect_uri: env.FACEBOOK_REDIRECT_URI!,
    state,
    response_type: "code",
    scope: "pages_show_list,instagram_basic"
  });

  return {
    authorizationUrl: `https://www.facebook.com/${env.META_GRAPH_VERSION}/dialog/oauth?${params.toString()}`,
    state
  };
};

export const resolveOAuthAccount = async (
  platform: SupportedPlatform,
  code: string,
  codeVerifier?: string
): Promise<{
  accessToken: string;
  refreshToken?: string;
  profile: ResolvedAccountProfile;
}> => {
  ensureProviderConfig(platform);

  if (platform === "linkedin") {
    const tokenResponse = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        client_id: env.LINKEDIN_CLIENT_ID!,
        client_secret: env.LINKEDIN_CLIENT_SECRET!,
        redirect_uri: env.LINKEDIN_REDIRECT_URI!
      }).toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      }
    );

    const accessToken = tokenResponse.data.access_token as string;
    const userResponse = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    return {
      accessToken,
      profile: {
        externalAccountId: userResponse.data.sub,
        username: userResponse.data.name ?? userResponse.data.email,
        profileImageUrl: userResponse.data.picture
      }
    };
  }

  if (platform === "x") {
    if (!codeVerifier) {
      throw new AppError(400, "INVALID_OAUTH_STATE", "Missing PKCE code verifier for X OAuth.");
    }

    const tokenResponse = await axios.post(
      "https://api.x.com/2/oauth2/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        client_id: env.X_CLIENT_ID!,
        redirect_uri: env.X_REDIRECT_URI!,
        code_verifier: codeVerifier
      }).toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      }
    );

    const accessToken = tokenResponse.data.access_token as string;
    const refreshToken = tokenResponse.data.refresh_token as string | undefined;
    const userResponse = await axios.get("https://api.x.com/2/users/me?user.fields=profile_image_url,public_metrics,username,name", {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    return {
      accessToken,
      refreshToken,
      profile: {
        externalAccountId: userResponse.data.data.id,
        username: userResponse.data.data.username,
        profileImageUrl: userResponse.data.data.profile_image_url,
        followers: userResponse.data.data.public_metrics?.followers_count
      }
    };
  }

  const tokenResponse = await axios.get(`https://graph.facebook.com/${env.META_GRAPH_VERSION}/oauth/access_token`, {
    params: {
      client_id: env.FACEBOOK_APP_ID,
      client_secret: env.FACEBOOK_APP_SECRET,
      redirect_uri: env.FACEBOOK_REDIRECT_URI,
      code
    }
  });

  const accessToken = tokenResponse.data.access_token as string;
  const accountsResponse = await axios.get(`https://graph.facebook.com/${env.META_GRAPH_VERSION}/me/accounts`, {
    params: {
      access_token: accessToken,
      fields: "name,connected_instagram_account{id,username,profile_picture_url}"
    }
  });

  const connectedInstagram = (accountsResponse.data.data as Array<{ connected_instagram_account?: { id: string; username: string; profile_picture_url?: string } }>).find(
    (account) => account.connected_instagram_account
  )?.connected_instagram_account;

  if (!connectedInstagram) {
    throw new AppError(
      400,
      "INSTAGRAM_ACCOUNT_NOT_FOUND",
      "No Instagram Business account was found. Link your Instagram account to a Facebook Page first."
    );
  }

  return {
    accessToken,
    profile: {
      externalAccountId: connectedInstagram.id,
      username: connectedInstagram.username,
      profileImageUrl: connectedInstagram.profile_picture_url
    }
  };
};
