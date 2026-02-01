import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  transpilePackages: ["@clerk/nextjs"],
  experimental: {
    turbo: {
      enabled: false
    }
  }
};
export default nextConfig;
