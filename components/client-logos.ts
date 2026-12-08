export type ClientLogo = {
  name: string;
  file: string;
  aspect: number;
  height: number;
  width: number;
};

/**
 * Official brand marks for the companies in the trust marquee.
 * Files live in public/logos; width comes from each mark’s own aspect ratio
 * so every logo keeps its real proportions at a shared optical size.
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Google", file: "/logos/google.svg", aspect: 3.048, height: 21, width: 64 },
  { name: "Microsoft", file: "/logos/microsoft.svg", aspect: 4.655, height: 21, width: 98 },
  { name: "Stripe", file: "/logos/stripe.svg", aspect: 2.393, height: 24, width: 57 },
  { name: "Vercel", file: "/logos/vercel.svg", aspect: 4.971, height: 21, width: 104 },
  { name: "Linear", file: "/logos/linear.svg", aspect: 4.001, height: 21, width: 84 },
  { name: "Figma", file: "/logos/figma.svg", aspect: 0.667, height: 26, width: 17 },
  { name: "Notion", file: "/logos/notion.svg", aspect: 2.876, height: 21, width: 60 },
  { name: "Spotify", file: "/logos/spotify.svg", aspect: 3.2, height: 21, width: 67 },
  { name: "Airbnb", file: "/logos/airbnb.svg", aspect: 3.18, height: 21, width: 67 },
  { name: "Shopify", file: "/logos/shopify.svg", aspect: 0.877, height: 26, width: 23 },
  { name: "Slack", file: "/logos/slack.svg", aspect: 3.938, height: 21, width: 83 },
  { name: "Datadog", file: "/logos/datadog.svg", aspect: 1, height: 26, width: 26 },
  { name: "Cloudflare", file: "/logos/cloudflare.svg", aspect: 6.737, height: 21, width: 141 },
  { name: "Twilio", file: "/logos/twilio.svg", aspect: 3.303, height: 21, width: 69 },
  { name: "Okta", file: "/logos/okta.svg", aspect: 3.03, height: 21, width: 64 },
  { name: "Segment", file: "/logos/segment.svg", aspect: 4.876, height: 21, width: 102 },
  { name: "Framer", file: "/logos/framer.svg", aspect: 0.667, height: 26, width: 17 },
  { name: "Supabase", file: "/logos/supabase.svg", aspect: 5.172, height: 21, width: 109 },
  { name: "Railway", file: "/logos/railway.svg", aspect: 1, height: 26, width: 26 },
  { name: "PlanetScale", file: "/logos/planetscale.svg", aspect: 1, height: 26, width: 26 },
];
