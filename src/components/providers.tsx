"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

/**
 * PostHog — StackOne project token (US Cloud, project 764724).
 *
 * A `phc_…` project token is write-only and meant to be public: it ships to the
 * browser the same way the GTM container and GA4 measurement IDs in
 * `app/layout.tsx` do. Personal keys (`phx_…`) are server-side secrets and live
 * only in the untracked `.env.local`.
 *
 * This site is a static export on S3 + CloudFront, so there is no server to
 * reverse-proxy `/ingest` through; events go straight to the US host.
 */
const POSTHOG_KEY = "phc_nt5DuWMwBr5h8Ab86LLthWPeQdhpRkWdw4HRLCtMPXsM";
const POSTHOG_HOST = "https://us.i.posthog.com";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    try {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        ui_host: "https://us.posthog.com",
        // No accounts on this site: keep anonymous visitors anonymous.
        person_profiles: "identified_only",
        capture_pageview: true,
        capture_pageleave: true,
        loaded: (client) => client.register({ site: "thestackone.com" }),
      });
    } catch {
      // Analytics must never break the page (blocked script, offline, etc.).
    }
  }, []);

  return <>{children}</>;
}
