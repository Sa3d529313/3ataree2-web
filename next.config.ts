import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // set when building for GitHub Pages, which serves the site at /<repo>/
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: { unoptimized: true },
  // lets a phone on the same Wi-Fi load the dev server's scripts (dev only)
  allowedDevOrigins: ["192.168.1.102", "192.168.1.103"],
};

export default nextConfig;
