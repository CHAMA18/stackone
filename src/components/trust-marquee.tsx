"use client";

import { CLIENT_LOGOS, type ClientLogo } from "./client-logos";

const ROW_ONE = CLIENT_LOGOS.slice(0, 10);
const ROW_TWO = CLIENT_LOGOS.slice(10);

function LogoTrack({ logos, reverse }: { logos: ClientLogo[]; reverse?: boolean }) {
  // Duplicate the set so the -50% / 0 keyframes loop seamlessly.
  const items = [...logos, ...logos];

  return (
    <div className="relative marquee-mask">
      <div className={reverse ? "flex animate-marquee-reverse" : "flex animate-marquee"}>
        {items.map((logo, i) => {
          const isClone = i >= logos.length;
          return (
          <div
            key={`${reverse ? "b" : "a"}-${logo.name}-${i}`}
            aria-hidden={isClone || undefined}
            className="group flex h-11 shrink-0 items-center justify-center px-8 md:px-14"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={isClone ? "" : logo.name}
              className="max-w-none object-contain opacity-50 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              decoding="async"
              height={logo.height}
              loading="lazy"
              src={logo.file}
              style={{ width: logo.width, height: logo.height }}
              width={logo.width}
            />
          </div>
          );
        })}
      </div>
    </div>
  );
}

export function TrustMarquee() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="mx-auto mb-10 flex max-w-[1440px] items-center justify-center gap-4 px-6 md:mb-12 md:px-20">
        <span className="hidden h-px w-10 bg-on-surface/12 sm:block" />
        <p className="text-center text-[9.5px] font-medium uppercase tracking-[0.28em] text-on-surface-variant/50">
          Trusted by teams shipping at global scale
        </p>
        <span className="hidden h-px w-10 bg-on-surface/12 sm:block" />
      </div>

      <div className="space-y-7 md:space-y-9">
        <LogoTrack logos={ROW_ONE} />
        <LogoTrack logos={ROW_TWO} reverse />
      </div>
    </section>
  );
}
