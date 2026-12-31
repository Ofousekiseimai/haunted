import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  /* /map and /map2 said nothing to a reader or to a crawler. The old paths are
     kept as permanent redirects so existing links and anything already indexed
     still land in the right place. */
  async redirects() {
    return [
      // One host only: www served a full duplicate of the site with a 200.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.haunted.gr" }],
        destination: "https://haunted.gr/:path*",
        permanent: true,
      },
      { source: "/map", destination: "/chartis-efimerides", permanent: true },
      { source: "/map2", destination: "/chartis-laografia", permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    // Inline the (small) global stylesheet so it no longer blocks first paint.
    inlineCss: true,
  },
  images: {
    // AVIF is ~30–50% smaller than WebP at the same quality.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "haunted.gr",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
