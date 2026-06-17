import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  productionBrowserSourceMaps: true,
  allowedDevOrigins: [
    '172.20.12.134',
    '172.20.13.61'
  ],
};

export default nextConfig;
