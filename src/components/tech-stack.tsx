"use client";

import { useEffect, useRef, useCallback } from "react";
import { SectionHeading } from "./section-heading";
import { TECH_LOGOS } from "./tech-logos";

const TECH_CATEGORIES = [
  {
    category: "Frontend",
    note: "Interfaces that feel instant.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    note: "Services built for load.",
    technologies: ["Node.js", "Python", "Rust", "Go", "GraphQL", "gRPC"],
  },
  {
    category: "Infrastructure",
    note: "Boring where it counts.",
    technologies: [
      "AWS",
      "Kubernetes",
      "Terraform",
      "Docker",
      "Redis",
      "PostgreSQL",
    ],
  },
  {
    category: "AI & Data",
    note: "Intelligence, shipped.",
    technologies: [
      "PyTorch",
      "LangChain",
      "Apache Spark",
      "Kafka",
      "Pinecone",
      "MLflow",
    ],
  },
];

export function TechStack() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = useCallback((e: MouseEvent, index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--hover-x", `${x}%`);
    card.style.setProperty("--hover-y", `${y}%`);
  }, []);

  useEffect(() => {
    const handlers = cardRefs.current.map((card, index) => {
      if (!card) return null;
      const handler = (e: MouseEvent) => handleMouseMove(e, index);
      card.addEventListener("mousemove", handler);
      return { card, handler };
    });

    return () => {
      handlers.forEach((entry) => {
        if (entry) entry.card.removeEventListener("mousemove", entry.handler);
      });
    };
  }, [handleMouseMove]);

  return (
    <section
      className="relative px-6 py-24 md:px-20 md:py-36"
      id="tech-stack"
    >
      <div className="pointer-events-none absolute right-0 top-1/3 h-[600px] w-[600px] rounded-full bg-primary/[0.02] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <SectionHeading
          index="04"
          eyebrow="Technology arsenal"
          title="Our tech"
          accent="stack"
          description="The most powerful, battle-tested technologies available — chosen with precision, assembled for scale."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_CATEGORIES.map((category, catIndex) => (
            <div
              key={category.category}
              ref={(el) => {
                cardRefs.current[catIndex] = el;
              }}
              className="tech-card glass-panel rounded-2xl border border-black/[0.05] p-6 md:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-on-surface">
                    {category.category}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-light leading-snug text-on-surface-variant/55">
                    {category.note}
                  </p>
                </div>
                <span className="font-mono text-[9.5px] tracking-[0.1em] text-on-surface-variant/30">
                  {String(catIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <ul>
                {category.technologies.map((name) => {
                  const logo = TECH_LOGOS[name];
                  return (
                    <li
                      key={name}
                      className="group/tech flex items-center gap-3 border-t border-black/[0.055] py-2.5"
                    >
                      <span className="flex h-5 w-9 shrink-0 items-center">
                        {logo ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={logo.file}
                            alt=""
                            aria-hidden="true"
                            width={logo.width}
                            height={logo.height}
                            loading="lazy"
                            decoding="async"
                            className="max-h-4 w-auto max-w-[36px] object-contain object-left opacity-60 grayscale transition-all duration-300 group-hover/tech:opacity-100 group-hover/tech:grayscale-0"
                          />
                        ) : null}
                      </span>
                      <span className="text-[12.5px] font-light tracking-[-0.005em] text-on-surface-variant/80 transition-colors duration-300 group-hover/tech:text-on-surface">
                        {name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-[9.5px] uppercase tracking-[0.22em] text-on-surface-variant/35">
          Twenty-four tools · one standard
        </p>
      </div>
    </section>
  );
}
