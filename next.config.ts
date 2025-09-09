import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "ncepzblauvkfwlvwatmu.supabase.co", // Corrigido aqui
      },
    ],
  },
};

export default nextConfig;