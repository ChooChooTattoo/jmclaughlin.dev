import type { MetadataRoute } from "next";
import { SITE_URL } from "./siteMetadata";

// Static export requires this route to be prerendered at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("sitemap.xml", SITE_URL).href,
  };
}
