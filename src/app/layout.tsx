import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "StackOne Solutions | Engineering the Extraordinary",
  description:
    "StackOne Solutions builds digital products for the world's most ambitious brands. Transforming complex challenges into elegant, high-performance solutions through precision engineering and visionary design.",
  verification: {
    google: "Okjj1Oea4gNMePMQjkhZdWxEDNpWIuxsrzfSnd7H4yE",
  },
  keywords: [
    "StackOne",
    "Engineering",
    "Software Development",
    "AI",
    "Cloud Infrastructure",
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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-on-surface">
        <Providers>{children}</Providers>
        {/* Google Analytics (gtag.js) */}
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
        <Analytics />
      </body>
    </html>
  );
}
