import type { Metadata } from "next";
import { profile } from "@/content/profile";

/** Canonical origin of the profile site, with the trailing slash the static export serves. */
export const SITE_URL = "https://jmclaughlin.dev/";

const siteName = profile.hero.headline;
const siteTitle = `${siteName} | Engineering Leader`;
const siteDescription = `Professional profile of ${siteName}, an engineering leader in cloud infrastructure, site reliability, and DevOps.`;

export const siteMetadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName,
    locale: "en_US",
    type: "website",
  },
};
