import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  reactStrictMode: true,
  transpilePackages: ["three"],
  poweredByHeader: false,
  images: {
    qualities: [60, 75, 80, 84],
  },
};

export default nextConfig;

