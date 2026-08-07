"use client";

import { useEffect } from "react";

export function TrackHomeView() {
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/views", {
      method: "POST",
      keepalive: true,
      signal: controller.signal,
    }).catch(() => {
      // Tracking must never break the homepage.
    });
    return () => controller.abort();
  }, []);

  return null;
}
