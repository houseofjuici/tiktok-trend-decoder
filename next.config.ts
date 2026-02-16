import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
};

// Wrap with Sentry if DSN is provided
export default process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(nextConfig, {
      silent: true,
      org: "meridian-app-house",
      project: process.env.NEXT_PUBLIC_APP_NAME || "tiktok-trend-decoder",
    })
  : nextConfig;
