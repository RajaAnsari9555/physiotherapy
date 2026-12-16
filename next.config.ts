import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Keep `next dev` artifacts separate from `next build` output.
  distDir: isDevelopment ? ".next-dev" : ".next",
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
