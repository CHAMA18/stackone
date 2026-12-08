"use client";

import { useEffect } from "react";

/**
 * PostHog is installed with the official HTML snippet in `app/layout.tsx`
 * (the docs' "Install with the HTML snippet" step): it lives in `<head>`, calls
 * `init` once, and captures pageviews, pageleaves and clicks on its own. Never
 * add a second `init` here — that would double-count every event.
 *
 * This component only adds custom events on top (`posthog.capture`), which the
 * docs describe under "Capture an event".
 */

type PostHogClient = {
  capture: (event: string, properties?: Record<string, unknown>) => void;
};

function posthogClient(): PostHogClient | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { posthog?: PostHogClient }).posthog;
}

/** Where on the page the click happened, for grouping conversions. */
function sectionOf(link: HTMLAnchorElement): string {
  const section = link.closest("section[id]");
  if (section) return section.id;
  if (link.closest("footer")) return "footer";
  if (link.closest("nav")) return "nav";
  return "page";
}

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Every conversion on this site is an email link. One delegated listener
    // keeps the markup untouched, and the capture phase runs before the mail
    // client takes over.
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      const link = target instanceof Element ? target.closest('a[href^="mailto:"]') : null;
      if (!(link instanceof HTMLAnchorElement)) return;

      const label = (link.getAttribute("aria-label") || link.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80);

      posthogClient()?.capture("contact_intent", {
        label,
        href: link.getAttribute("href"),
        section: sectionOf(link),
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return <>{children}</>;
}
