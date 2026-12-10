import { SITE_CONFIG } from "@/constants/site";

// Bump this date when page content changes meaningfully.
const LAST_UPDATED = new Date("2026-12-11");

export default function sitemap() {
  const { url } = SITE_CONFIG;
  return [
    {
      url,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${url}/services`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
