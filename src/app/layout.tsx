import type { Metadata } from "next";
import Script from "next/script";
import { Providers } from "@/components/providers";
import "./globals.css";

/**
 * PostHog — official JavaScript snippet (Option 2).
 *
 * Loaded as an inline script so it runs before the page hydrates; the SDK is
 * pulled from `us-assets.i.posthog.com`. The `phc_…` project token is public
 * and write-only by design. Do not add a second `posthog.init()` anywhere —
 * that would double-count every pageview.
 *
 * Local development is deliberately excluded: `init` is skipped on localhost /
 * 127.0.0.1 / ::1, so `next dev` and static-export previews send nothing to the
 * production project. The snippet's stub still defines `window.posthog`, so
 * `posthog.capture()` calls from `providers.tsx` queue harmlessly and no request
 * is ever made.
 */
const POSTHOG_SNIPPET = `
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
if (!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(window.location.hostname)) {
  posthog.init('phc_nt5DuWMwBr5h8Ab86LLthWPeQdhpRkWdw4HRLCtMPXsM', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
  });
}
`;

const SITE_DESCRIPTION =
  "StackOne Solutions engineers innovative technology solutions — AI, cloud infrastructure, and full-stack software — turning complex challenges into reliable, high-performance systems for the world's most ambitious brands.";

/**
 * Share card used by LinkedIn, Slack, X and iMessage. Rendered at 1200×630 in
 * the site's own cream/ink palette so a pasted link shows the brand instead of
 * a bare URL. Regenerate `public/images/og-cover.png` rather than pointing this
 * at a different asset, so the metadata keeps a single, sized, verified image.
 */
const SHARE_IMAGE = {
  url: "/images/og-cover.png",
  width: 1200,
  height: 630,
  type: "image/png" as const,
  alt: "StackOne Solutions — engineering the extraordinary",
};

export const metadata: Metadata = {
  /**
   * Resolves every relative URL in this metadata (notably the canonical below)
   * to the one origin that should be indexed. The same page answers on the raw
   * CloudFront hostname and at /index.html, so the canonical has to be absolute
   * and hard-coded to `www` rather than derived from the request host.
   */
  metadataBase: new URL("https://www.thestackone.com"),
  title: "StackOne Solutions | Innovative Technology Solutions",
  description: SITE_DESCRIPTION,
  verification: {
    google: "Okjj1Oea4gNMePMQjkhZdWxEDNpWIuxsrzfSnd7H4yE",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "StackOne Solutions",
    title: "StackOne Solutions | Innovative Technology Solutions",
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "StackOne Solutions | Innovative Technology Solutions",
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
  keywords: [
    "StackOne",
    "Innovative Technology Solutions",
    "Technology Partner",
    "Software Development",
    "AI",
    "Cloud Infrastructure",
    "Digital Transformation",
    "Product Strategy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* PostHog */}
        <script dangerouslySetInnerHTML={{ __html: POSTHOG_SNIPPET }} />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-on-surface">
        {/* Google Tag Manager — no-JS fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P9K5NS88"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Providers>{children}</Providers>

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P9K5NS88');`}
        </Script>

        {/*
          Google Analytics 4 — G-PZ6G3GZCJE.
          Kept alongside GTM-P9K5NS88 because the container reports to a
          different property (G-BBCEZ1MMWY). Delete this block once you have
          confirmed which property should own the site's reporting.
        */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PZ6G3GZCJE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PZ6G3GZCJE');
          `}
        </Script>
      </body>
    </html>
  );
}
