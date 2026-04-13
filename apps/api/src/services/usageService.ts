import { PLAN_LIMITS } from "../constants/plans";
import { AppError } from "../lib/AppError";
import { Usage } from "../models/Usage";
import { IUserDocument } from "../models/User";

const currentMonth = () => new Date().toISOString().slice(0, 7);

export const getOrCreateUsage = async (user: IUserDocument) => {
  const month = currentMonth();
  return (
    (await Usage.findOne({ userId: user.id, month })) ||
    Usage.create({ userId: user.id, month })
  );
};

export const assertUsageLimit = async (
  user: IUserDocument,
  key: keyof (typeof PLAN_LIMITS)[typeof user.plan]
) => {
  const usage = await getOrCreateUsage(user);
  const limit = PLAN_LIMITS[user.plan][key];
  const current = usage.get(key) as number;

  if (current >= limit) {
    throw new AppError(402, "PLAN_LIMIT_REACHED", `You have reached the ${key} limit for the ${user.plan} plan.`);
  }

  return usage;
};
