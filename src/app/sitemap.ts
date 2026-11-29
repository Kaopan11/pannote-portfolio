import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// List the one public page for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl() }];
}
