import type { NextConfig } from "next";

// Blog posts were once also published under /tours/ and /trips/.
// Send those old links to the real blog page.
const MOVED_BLOG_POSTS = [
  "how-much-does-a-trip-to-morocco-cost",
  "best-time-to-travel-to-morocco",
  "is-it-safe-to-travel-to-morocco",
  "morocco-walking-tour",
  "camping-in-morocco",
  "morocco-in-december",
  "riads-in-morocco",
].join("|");

const nextConfig: NextConfig = {
  trailingSlash: true,

  async redirects() {
    return [
      ...["tours", "trips"].map((section) => ({
        source: `/${section}/:slug(${MOVED_BLOG_POSTS})/`,
        destination: "/blog/:slug/",
        permanent: true,
      })),
      // English lives at the root, without a language prefix
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+/", permanent: true },
    ];
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cms.vacationstomorocco.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "vacationstomorocco.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.vacationstomorocco.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
