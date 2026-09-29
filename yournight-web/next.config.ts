import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/YourNight-Web",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
