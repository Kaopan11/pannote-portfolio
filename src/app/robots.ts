import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Tell crawlers they may read the site, and where the sitemap is.
export default function robots(): MetadataRoute.Robots {
  // Point the sitemap at the same public address as the metadata.
  const url = siteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${url}/sitemap.xml`,
  };
}
