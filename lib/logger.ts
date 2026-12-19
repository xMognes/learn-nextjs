import { configure, getConsoleSink } from "@logtape/logtape";
import { getSentrySink } from "@logtape/sentry";

export async function setupLogger() {
  await configure({
    sinks: {
      console: getConsoleSink(),
      sentry: getSentrySink(),
    },
    loggers: [
      {
        category: "nextapp",
        lowestLevel: "debug",
        sinks: ["console", "sentry"],
      },
    ],
  });
}
