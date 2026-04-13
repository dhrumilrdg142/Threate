import crypto from "crypto";

export const createRandomString = (size = 32) => crypto.randomBytes(size).toString("base64url");

export const createCodeChallenge = (verifier: string) =>
  crypto.createHash("sha256").update(verifier).digest("base64url");
