import cron from "node-cron";
import { env } from "../config/env";
import { logger } from "../lib/logger";
import { Post } from "../models/Post";
import { ScheduledPost } from "../models/ScheduledPost";
import { SocialAccount } from "../models/SocialAccount";
import { publishToPlatform } from "../services/publisherService";

export const startSchedulePublisher = () => {
  cron.schedule(env.CRON_SCHEDULE, async () => {
    const duePosts = await ScheduledPost.find({
      status: "queued",
      scheduledFor: { $lte: new Date() }
    }).limit(20);

    for (const item of duePosts) {
      try {
        item.status = "processing";
        await item.save();

        const [post, account] = await Promise.all([
          Post.findById(item.postId),
          SocialAccount.findById(item.socialAccountId)
        ]);

        if (!post || !account) {
          item.status = "failed";
          item.lastError = "Missing post or social account";
          await item.save();
          continue;
        }

        await publishToPlatform(account, post.content);
        item.status = "published";
        post.status = "published";
        post.publishedAt = new Date();

        await Promise.all([item.save(), post.save()]);
      } catch (error) {
        item.status = "failed";
        item.retryCount += 1;
        item.lastError = error instanceof Error ? error.message : "Unknown scheduling error";
        await item.save();
        logger.error({ err: error, scheduledPostId: item.id }, "Failed to publish scheduled post");
      }
    }
  });
};
