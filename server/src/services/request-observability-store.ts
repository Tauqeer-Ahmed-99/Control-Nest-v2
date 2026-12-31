import database from "@/database";
import { observabilityLogs } from "@/database/schema";
import tryCatch from "@/utils/try-catch";
import { lt, sql } from "drizzle-orm";

type ServerObservabilityEvent = {
  id: string;
  requestId: string;
  createdAt: Date;
  source: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  input: unknown;
  output: unknown;
  error: unknown;
  userId: string | null;
  controllerDeviceId: string | null;
};

export const recordServerObservabilityEvent = async (
  event: ServerObservabilityEvent,
) => {
  const result = await tryCatch(() =>
    database.insert(observabilityLogs).values(event),
  );
  if (result.error) {
    console.error("Unable to persist request observability event", event.id);
  }

  // The privacy policy says that events go after a year. No job runs by itself
  // here, so about one in 500 requests removes the old ones.
  if (Math.random() < 1 / 500) {
    const removal = await tryCatch(() =>
      database
        .delete(observabilityLogs)
        .where(lt(observabilityLogs.createdAt, sql`now() - interval '1 year'`)),
    );
    if (removal.error) {
      console.error("Unable to remove old request observability events");
    }
  }
};
