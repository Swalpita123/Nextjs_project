import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: __dirname // explicitly set the root
  }
};

export default nextConfig;
