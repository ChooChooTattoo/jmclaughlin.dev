import type { Metadata } from "next";
import { SITE_URL } from "./site";

const siteTitle = "Joe McLaughlin | Engineering Leader";
const siteDescription =
  "Professional profile of Joe McLaughlin, an engineering leader in cloud infrastructure, site reliability, and DevOps.";

export const siteMetadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName: "Joe McLaughlin",
    locale: "en_US",
    type: "website",
  },
};
