import { db } from "./db";
import type { Prisma } from "../generated/prisma";

export function trackEvent(
  userId: string,
  event: string,
  metadata?: Record<string, unknown>
): void {
  void db.behaviorEvent.create({
    data: { userId, event, metadata: metadata as Prisma.InputJsonValue },
  });
}
