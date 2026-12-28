import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@breatheui/registry"],
  outputFileTracingIncludes: {
    "/llms.txt": ["./public/r/registry.json"],
  },
};

export default nextConfig;
