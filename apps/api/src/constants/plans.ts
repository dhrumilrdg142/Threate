export const PLAN_LIMITS = {
  starter: {
    monthlyGenerations: 50,
    monthlyScheduledPosts: 100,
    connectedAccounts: 3
  },
  growth: {
    monthlyGenerations: 500,
    monthlyScheduledPosts: 1000,
    connectedAccounts: 15
  },
  scale: {
    monthlyGenerations: 5000,
    monthlyScheduledPosts: 10000,
    connectedAccounts: 50
  }
} as const;

export type PlanName = keyof typeof PLAN_LIMITS;
