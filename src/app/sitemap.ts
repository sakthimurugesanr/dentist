import type { MetadataRoute } from "next";
import {
  site,
  treatments,
  dentists,
  locations,
  articles,
} from "@/data/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/treatments",
    "/dentists",
    "/appointments",
    "/pricing",
    "/gallery",
    "/blog",
    "/contact",
    "/locations",
    "/privacy",
    "/terms",
    "/cancellation",
    "/accessibility",
    ...treatments.map((t) => `/treatments/${t.slug}`),
    ...dentists.map((t) => `/dentists/${t.slug}`),
    ...locations.map((t) => `/locations/${t.slug}`),
    ...articles.map((t) => `/blog/${t.slug}`),
  ].map((path) => ({
    url: site.origin + path,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
