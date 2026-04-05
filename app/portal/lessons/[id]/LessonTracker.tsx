"use client";

import { useEffect, useRef } from "react";

const HEARTBEAT_INTERVAL = 30; // seconds

export default function LessonTracker({ lessonId }: { lessonId: string }) {
  const secondsRef = useRef(0);

  useEffect(() => {
    const tick = setInterval(() => {
      secondsRef.current += HEARTBEAT_INTERVAL;

      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId,
          action: "heartbeat",
          seconds: HEARTBEAT_INTERVAL,
        }),
      }).catch(() => {
        // fire-and-forget — ignore transient network errors
      });
    }, HEARTBEAT_INTERVAL * 1000);

    return () => clearInterval(tick);
  }, [lessonId]);

  return null;
}
