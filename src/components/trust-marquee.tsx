"use client";

import { CLIENT_LOGOS, type ClientLogo } from "./client-logos";

const ROW_ONE = CLIENT_LOGOS.slice(0, 10);
const ROW_TWO = CLIENT_LOGOS.slice(10);

function LogoTrack({ logos, reverse }: { logos: ClientLogo[]; reverse?: boolean }) {
  // Duplicate the set so the -50% / 0 keyframes loop seamlessly.
  const items = [...logos, ...logos];

  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 md:w-40 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 md:w-40 bg-gradient-to-l from-surface to-transparent" />
      <div className={reverse ? "flex animate-marquee-reverse" : "flex animate-marquee"}>
        {items.map((logo, i) => (
          <div
            key={`${reverse ? "b" : "a"}-${logo.name}-${i}`}
            className="group flex h-10 shrink-0 items-center justify-center px-7 md:px-12"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={logo.name}
              className="max-w-none object-contain opacity-55 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              decoding="async"
              height={logo.height}
              loading="lazy"
              src={logo.file}
              style={{ width: logo.width, height: logo.height }}
              width={logo.width}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustMarquee() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 mb-10">
        <p className="text-center text-[11px] text-on-surface-variant/55 uppercase tracking-[0.3em] font-medium">
          Trusted by industry leaders worldwide
        </p>
      </div>

      <div className="space-y-6 md:space-y-8">
        <LogoTrack logos={ROW_ONE} />
        <LogoTrack logos={ROW_TWO} reverse />
      </div>
    </section>
  );
}
