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
      </body>
    </html>
  );
}
