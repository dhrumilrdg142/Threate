export type Platform = "instagram" | "x" | "linkedin";

export interface User {
  id: string;
  name: string;
  email: string;
  plan: "starter" | "growth" | "scale";
  profile: {
    timezone: string;
    company: string;
    bio: string;
  };
}

export interface SocialAccount {
  _id: string;
  platform: Platform;
  username: string;
  status: "connected" | "expired" | "error";
  profileImageUrl?: string;
  audience?: string;
  followers?: number;
  lastSyncAt?: string;
}

export interface Post {
  _id: string;
  topic: string;
  tone: string;
  platform: Platform;
  content: string;
  hashtags: string[];
  status: "draft" | "published" | "scheduled" | "failed";
  createdAt: string;
}

export interface DashboardOverview {
  metrics: {
    connectedAccounts: number;
    totalPosts: number;
    queuedPosts: number;
    engagementRate: number;
  };
  recentPosts: Post[];
}
