import type { MetadataRoute } from "next";

/**
 * The site is a single static landing page, so the sitemap has one entry.
 *
 * Uses the `www` host on purpose: it is the only origin that resolves (the apex
 * still points at a dead CloudFront distribution), and it matches the canonical
 * host used in the metadata.
 *
 * No `lastModified` is emitted: it would either be a real content date that has
 * to be maintained by hand or a build timestamp that changes on every deploy
 * and falsely claims the page was edited.
 */
const SITE_URL = "https://www.thestackone.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
