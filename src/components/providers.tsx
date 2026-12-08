"use client";

/**
 * PostHog is initialised by the inline snippet in `app/layout.tsx` (the
 * official "add the JavaScript snippet to your HTML" install), so there is
 * deliberately no `posthog.init()` here — a second init would duplicate every
 * pageview.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
