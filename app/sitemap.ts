import type { MetadataRoute } from "next";
import { SITE_URL } from "./data/links";

// Fixed dates: Google only trusts <lastmod> when it matches a real content
// change; new Date() would move on every build and be ignored. Bump the
// matching constant by hand when that page's content changes.
// Source: last commit touching each page file (2026-12-17, git log).
const HOME_LAST_MODIFIED = "2026-12-16";
const CARD_LAST_MODIFIED = "2026-12-17";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: HOME_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/tarjeta`,
      lastModified: CARD_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
