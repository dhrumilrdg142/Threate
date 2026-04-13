import { Request, Response } from "express";
import mongoose from "mongoose";
import { NotFoundError } from "../lib/AppError";
import { successResponse } from "../lib/ApiResponse";
import { Post } from "../models/Post";
import { ScheduledPost } from "../models/ScheduledPost";
import { SocialAccount } from "../models/SocialAccount";
import { generateSocialPost } from "../services/aiService";
import { assertUsageLimit, getOrCreateUsage } from "../services/usageService";

export const getDashboardOverview = async (req: Request, res: Response) => {
  const [accounts, posts, scheduled, latestPosts] = await Promise.all([
    SocialAccount.countDocuments({ userId: req.user!.id }),
    Post.countDocuments({ userId: req.user!.id }),
    ScheduledPost.countDocuments({ userId: req.user!.id, status: "queued" }),
    Post.find({ userId: req.user!.id }).sort({ createdAt: -1 }).limit(5)
  ]);

  res.json(
    successResponse(
      {
        metrics: {
          connectedAccounts: accounts,
          totalPosts: posts,
          queuedPosts: scheduled,
          engagementRate: 6.2
        },
        recentPosts: latestPosts
      },
      "Dashboard loaded"
    )
  );
};

export const listPosts = async (req: Request, res: Response) => {
  const posts = await Post.find({ userId: req.user!.id }).sort({ createdAt: -1 });
  res.json(successResponse({ posts }, "Posts loaded"));
};

export const generatePost = async (req: Request, res: Response) => {
  const usage = await assertUsageLimit(req.user!, "monthlyGenerations");
  const generated = await generateSocialPost(req.body);

  const post = await Post.create({
    userId: req.user!.id,
    platform: req.body.platform,
    topic: req.body.topic,
    tone: req.body.tone,
    content: generated.content,
    hashtags: generated.hashtags ?? []
  });

  usage.aiGenerations += 1;
  await usage.save();

  res.status(201).json(successResponse({ post, generated }, "AI post generated"));
};

export const schedulePost = async (req: Request, res: Response) => {
  const usage = await assertUsageLimit(req.user!, "monthlyScheduledPosts");
  const [post, socialAccount] = await Promise.all([
    Post.findOne({ _id: new mongoose.Types.ObjectId(req.body.postId), userId: req.user!.id }),
    SocialAccount.findOne({ _id: new mongoose.Types.ObjectId(req.body.socialAccountId), userId: req.user!.id })
  ]);

  if (!post) {
    throw new NotFoundError("Post not found");
  }

  if (!socialAccount) {
    throw new NotFoundError("Social account not found");
  }

  post.status = "scheduled";
  post.socialAccountId = socialAccount._id;
  await post.save();

  const scheduledPost = await ScheduledPost.create({
    userId: req.user!.id,
    postId: post._id,
    socialAccountId: socialAccount._id,
    scheduledFor: new Date(req.body.scheduledFor)
  });

  usage.scheduledPosts += 1;
  await usage.save();

  res.status(201).json(successResponse({ scheduledPost }, "Post scheduled"));
};
