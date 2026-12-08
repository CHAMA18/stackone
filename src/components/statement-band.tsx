const PRINCIPLES = [
  {
    num: "01",
    title: "Precision over volume",
    copy:
      "Fewer engagements, deeper commitment. Every system we ship is measured, reviewed and owned from architecture through to production.",
  },
  {
    num: "02",
    title: "Architecture as strategy",
    copy:
      "The shape of the software becomes the shape of the business. We design for the horizon, not for the next release.",
  },
  {
    num: "03",
    title: "Built to outlive us",
    copy:
      "Documented, observable, transferable. We hand over systems your own team can carry further than we could.",
  },
];

const TICKER = [
  "Strategy",
  "Architecture",
  "Engineering",
  "Intelligence",
  "Infrastructure",
  "Evolution",
];

function TickerRow() {
  return (
    <div className="flex w-max items-center animate-marquee">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
          {TICKER.map((word) => (
            <div key={`${copy}-${word}`} className="flex items-center">
              <span className="px-7 font-mono text-[10px] uppercase tracking-[0.28em] text-[#f4f1e8]/45">
                {word}
              </span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#f4f1e8]/25" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function StatementBand() {
  return (
    <section
      aria-labelledby="statement-heading"
      className="relative overflow-hidden bg-[#17150f] text-[#f4f1e8]"
    >
      <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#f4f1e8]/[0.06] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-24 md:px-20 md:pb-20 md:pt-32">
        <div className="flex items-center gap-3 md:gap-4">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#f4f1e8]/35">
            (00)
          </span>
          <span className="h-px w-8 bg-[#f4f1e8]/20 md:w-12" />
          <span className="text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#f4f1e8]/50">
            The standard
          </span>
        </div>

        <h2
          id="statement-heading"
          className="mt-10 max-w-[20ch] text-[clamp(34px,5.9vw,82px)] font-bold leading-[0.98] tracking-[-0.045em]"
        >
          Technology should feel{" "}
          <span className="editorial font-normal text-[#f4f1e8]/55">
            inevitable
          </span>
          .
        </h2>

        <p className="mt-8 max-w-xl text-[15px] font-light leading-relaxed text-[#f4f1e8]/55">
          Effortless on the surface, relentlessly engineered beneath it. That is
          the only standard we hold ourselves to — and the reason our partners
          trust us with systems they cannot afford to get wrong.
        </p>

        <div className="mt-14 grid gap-9 border-t border-[#f4f1e8]/12 pt-9 md:mt-16 md:grid-cols-3 md:gap-10">
          {PRINCIPLES.map((principle) => (
            <div key={principle.num}>
              <div className="mb-4 font-mono text-[10px] tracking-[0.18em] text-[#f4f1e8]/35">
                {principle.num}
              </div>
              <h3 className="mb-2 text-[17px] font-semibold tracking-[-0.01em] text-[#f4f1e8]/90">
                {principle.title}
              </h3>
              <p className="max-w-xs text-[13.5px] font-light leading-relaxed text-[#f4f1e8]/45">
                {principle.copy}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 border-y border-[#f4f1e8]/10 py-3.5">
        <div className="marquee-mask overflow-hidden">
          <TickerRow />
        </div>
      </div>
    </section>
  );
}
