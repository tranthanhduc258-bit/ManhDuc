import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Ảnh sản phẩm tải lên từ trang quản trị (Vercel Blob)
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/gio-hang", destination: "/mua-hang", permanent: true },
      { source: "/dat-hang", destination: "/mua-hang", permanent: true },
      { source: "/dat-hang/:path*", destination: "/mua-hang", permanent: true },
      { source: "/san-pham/chun-yi-tian-:rest", destination: "/san-pham", permanent: true },
      { source: "/san-pham/ollaa-huong-dau", destination: "/san-pham/ollaa-dau", permanent: true },
      { source: "/san-pham/ollaa-loc-4", destination: "/san-pham/ollaa-dau", permanent: true },
      { source: "/san-pham/ollaa-khay-20", destination: "/san-pham/ollaa-dau", permanent: true },
      { source: "/san-pham/ollaa-thung-80", destination: "/san-pham/ollaa-dau", permanent: true },
    ];
  },
};

export default nextConfig;
