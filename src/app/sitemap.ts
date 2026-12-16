import type { MetadataRoute } from "next";
import { projectStudies } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projectStudies.map(({ slug }) => `/work/${slug}`)].map((path) => ({
    url: new URL(path, siteUrl).href
  }));
}
