import type { NextConfig } from "next";

const config: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: { formats: ["image/webp"], qualities: [75, 85] },
  // The saved dev cache went stale and crashed `next dev` (Turbopack "task is missing in memory or persistent storage")
  experimental: { turbopackFileSystemCacheForDev: false },
};
export default config;
