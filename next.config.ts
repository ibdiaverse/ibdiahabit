import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ibdiahabit",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;