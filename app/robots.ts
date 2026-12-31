import type { MetadataRoute } from "next";

const BASE_URL = "https://haunted.gr";

export default function robots(): MetadataRoute.Robots {
  return {
    sitemap: `${BASE_URL}/sitemap.xml`,
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/private", "/search", "/en/search"],
      },
    ],
  };
}

