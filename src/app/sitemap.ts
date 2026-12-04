import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://mrfixit.mrfixitsolutions.workers.dev"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/services` },
    { url: `${siteUrl}/business-it-support` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/contact` },
  ];
}
