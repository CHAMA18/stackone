interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  className?: string;
}

/**
 * Shared editorial section header: numbered rule, micro label, oversized
 * headline with a serif italic accent, and an optional supporting line.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  className = "mb-16 md:mb-20",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="mb-6 flex items-center gap-3 md:gap-4">
        <span className="font-mono text-[10px] tracking-[0.18em] text-on-surface-variant/40">
          ({index})
        </span>
        <span className="h-px w-8 bg-on-surface/15 md:w-12" />
        <span className="text-[9.5px] font-medium uppercase tracking-[0.26em] text-on-surface-variant/60">
          {eyebrow}
        </span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="text-[clamp(34px,5.4vw,62px)] font-bold leading-[0.98] tracking-[-0.045em] text-on-surface">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="editorial font-normal text-gradient-subtle">
                {accent}
              </span>
            </>
          ) : null}
        </h2>

        {description ? (
          <p className="max-w-sm text-[14.5px] font-light leading-relaxed text-on-surface-variant/65 md:text-right">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
