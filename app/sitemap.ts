import type { MetadataRoute } from "next";
import { SITE_URL } from "./siteMetadata";

// Static export requires this route to be prerendered at build time,
// so lastModified is the date of the build that deployed it.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
