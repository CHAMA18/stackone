import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The marketing site is fully static and is served from S3 + CloudFront.
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
