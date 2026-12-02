import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/gio-hang", destination: "/mua-hang", permanent: true },
      { source: "/dat-hang", destination: "/mua-hang", permanent: true },
      { source: "/dat-hang/:path*", destination: "/mua-hang", permanent: true },
      { source: "/san-pham/ollaa-huong-dau", destination: "/san-pham/ollaa-loc-4", permanent: true },
    ];
  },
};

export default nextConfig;
