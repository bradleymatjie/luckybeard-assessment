import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js requires the domain of images returned by the API.
  // we can store the domain in the env file and it will be loaded here
  images: process.env.IMAGE_HOSTNAME
    ? {
        remotePatterns: [
          { protocol: "https", hostname: process.env.IMAGE_HOSTNAME },
          { protocol: "http", hostname: process.env.IMAGE_HOSTNAME },
        ],
      }
    : undefined,
};

export default nextConfig;
