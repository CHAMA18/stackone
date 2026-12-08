import type { Metadata } from "next";
import Script from "next/script";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "StackOne Solutions | Innovative Technology Solutions",
  description:
    "StackOne Solutions engineers innovative technology solutions — AI, cloud infrastructure, and full-stack software — turning complex challenges into reliable, high-performance systems for the world's most ambitious brands.",
  verification: {
    google: "Okjj1Oea4gNMePMQjkhZdWxEDNpWIuxsrzfSnd7H4yE",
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
