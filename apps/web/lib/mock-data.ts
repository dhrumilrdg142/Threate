import { DashboardOverview, Post, SocialAccount } from "@/types";

export const mockOverview: DashboardOverview = {
  metrics: {
    connectedAccounts: 3,
    totalPosts: 28,
    queuedPosts: 6,
    engagementRate: 6.2
  },
  recentPosts: [
    {
      _id: "1",
      topic: "AI product launch",
      tone: "professional",
      platform: "linkedin",
      content: "Launching an AI workflow should feel like momentum, not overhead.",
      hashtags: ["#AI", "#SaaS"],
      status: "scheduled",
      createdAt: new Date().toISOString()
    },
    {
      _id: "2",
      topic: "Growth sprint",
      tone: "bold",
      platform: "x",
      content: "Fast teams do not just move fast. They reduce decision drag.",
      hashtags: ["#startup", "#growth"],
      status: "published",
      createdAt: new Date().toISOString()
    }
  ]
};

export const mockAccounts: SocialAccount[] = [
  {
    _id: "1",
    platform: "instagram",
    username: "@threatehq",
    status: "connected",
    audience: "Founders and creators",
    followers: 18400,
    lastSyncAt: new Date(Date.now() - 15 * 60 * 1000).toISOString()
  },
  {
    _id: "2",
    platform: "x",
    username: "@threatehq",
    status: "connected",
    audience: "SaaS operators",
    followers: 9200,
    lastSyncAt: new Date(Date.now() - 42 * 60 * 1000).toISOString()
  },
  {
    _id: "3",
    platform: "linkedin",
    username: "Threate",
    status: "connected",
    audience: "B2B marketing teams",
    followers: 12600,
    lastSyncAt: new Date(Date.now() - 9 * 60 * 1000).toISOString()
  }
];

export const mockPosts: Post[] = mockOverview.recentPosts;

export const quickStartChecklist = [
  { id: "connect", label: "Connect your first social account", done: true },
  { id: "voice", label: "Set brand voice defaults", done: true },
  { id: "campaign", label: "Generate a launch-week content set", done: false },
  { id: "schedule", label: "Queue three posts for this week", done: false }
];

export const contentIdeas = [
  "Turn a product changelog into a customer-friendly post",
  "Share a founder insight from this week's sprint",
  "Repurpose a case study into a multi-platform campaign",
  "Create a launch teaser with a bold CTA"
];

export const contentTemplates = [
  {
    id: "launch",
    title: "Launch update",
    description: "For product releases, milestones, and feature announcements."
  },
  {
    id: "thought-leadership",
    title: "Thought leadership",
    description: "For insight-led posts that position the brand voice clearly."
  },
  {
    id: "case-study",
    title: "Case study highlight",
    description: "For customer wins, proof points, and before-after stories."
  }
];

export const recommendedTimeSlots = [
  "Today, 5:30 PM",
  "Tomorrow, 9:00 AM",
  "Thursday, 1:30 PM",
  "Friday, 10:00 AM"
];

export const workflowDefaults = {
  brandVoice: "Confident, sharp, and useful",
  approvalMode: "One-step review",
  cadence: "4 posts per week",
  timezone: "Asia/Calcutta"
};
