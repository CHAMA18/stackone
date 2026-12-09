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
  "StackOne Solutions engineers AI, cloud infrastructure and full-stack software — turning complex challenges into reliable, high-performance systems.";

/**
 * Search-result icons. Google shows a site's logo in results only when it can
 * fetch a square icon that is a multiple of 48 px, so the set below ships exact
 * 48/96/144/192/512 px PNGs plus a multi-size `favicon.ico`. The files live in
 * `public/` and are declared here instead of using the `src/app/icon.*` file
 * convention, which emitted a single 512 px icon and a 16/32 px `.ico`.
 */
const ICONS = {
  icon: [
    { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
    { url: "/icons/icon-144.png", sizes: "144x144", type: "image/png" },
    { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    { url: "/icons/icon.svg", sizes: "any", type: "image/svg+xml" },
  ],
  shortcut: "/favicon.ico",
  apple: [
    {
      url: "/icons/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  ],
};

/**
 * Organization + WebSite structured data. This is what lets Google attach the
 * brand name, logo and description to the result instead of guessing, and it
 * separates this company from the unrelated StackOne AI gateway product.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.thestackone.com/#organization",
      name: "StackOne Solutions",
      url: "https://www.thestackone.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.thestackone.com/icons/icon-512.png",
        width: 512,
        height: 512,
      },
      image: "https://www.thestackone.com/images/og-cover.png",
      description: SITE_DESCRIPTION,
      email: "hello@thestackone.com",
      founder: { "@type": "Person", name: "Chungu Chipimo Chama" },
      areaServed: ["Nairobi", "London", "Worldwide"],
      knowsAbout: [
        "Software engineering",
        "Artificial intelligence",
        "Cloud infrastructure",
        "Full-stack development",
        "Product strategy",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "hello@thestackone.com",
          availableLanguage: ["en"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.thestackone.com/#website",
      url: "https://www.thestackone.com/",
      name: "StackOne Solutions",
      inLanguage: "en",
      publisher: { "@id": "https://www.thestackone.com/#organization" },
    },
  ],
};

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
  applicationName: "StackOne Solutions",
  authors: [{ name: "StackOne Solutions", url: "https://www.thestackone.com/" }],
  creator: "StackOne Solutions",
  publisher: "StackOne Solutions",
  icons: ICONS,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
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
