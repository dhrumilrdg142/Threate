import app from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./db/connect";
import { startSchedulePublisher } from "./jobs/schedulePublisher";
import { logger } from "./lib/logger";

const bootstrap = async () => {
  await connectDatabase();
  startSchedulePublisher();

  app.listen(env.PORT, () => {
    logger.info(`API listening on port ${env.PORT}`);
  });
};

bootstrap().catch((error) => {
  logger.fatal({ err: error }, "Failed to start API");
  process.exit(1);
});
