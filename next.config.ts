import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["api.qrserver.com"],
  },

  async redirects() {
    return [
      {
        source: "/:path((?!$).*)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
