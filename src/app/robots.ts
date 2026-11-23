import type { MetadataRoute } from "next";
import { site } from "@/data/content";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(process.env.INDEX_SITE === "true"
        ? { allow: "/", disallow: "/api/" }
        : { disallow: "/" }),
    },
    sitemap: site.origin + "/sitemap.xml",
  };
}
