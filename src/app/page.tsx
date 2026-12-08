"use client";

import { useEffect, useState } from "react";
import { HeroParticles } from "@/components/hero-particles";
import { MouseGradient } from "@/components/mouse-gradient";
import { PremiumCursor } from "@/components/premium-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ExpertiseCarousel } from "@/components/expertise-carousel";
import { TrustMarquee } from "@/components/trust-marquee";
import { AnimatedCounter } from "@/components/animated-counter";
import { TechStack } from "@/components/tech-stack";
import { Testimonials } from "@/components/testimonials";
import { ParallaxImage } from "@/components/parallax-image";
import { SpotlightCard } from "@/components/spotlight-card";
import { AuroraBackground } from "@/components/aurora-background";
import { SectionHeading } from "@/components/section-heading";
import { StatementBand } from "@/components/statement-band";

const NAV_LINKS = [
  { href: "#expertise", label: "Expertise" },
  { href: "#ventures", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#team", label: "Team" },
];

const STATS = [
  { value: 200, suffix: "+", label: "Solutions Delivered" },
  { value: 99.9, suffix: "%", label: "Uptime SLA" },
  { value: 50, suffix: "ms", label: "Avg. Latency" },
  { value: 4.9, suffix: "/5", label: "Client Rating" },
];

const HERO_INDEX = [
  { num: "01", label: "AI & Machine Learning" },
  { num: "02", label: "Cloud Infrastructure" },
  { num: "03", label: "Full-Stack Product" },
  { num: "04", label: "Product Strategy" },
];

const VENTURES = [
  {
    title: "PayRoute Africa",
    description:
      "Seamless cross-border payment infrastructure connecting 40+ African currencies with real-time settlement, mobile money integration, and compliance across 25 countries. Powering the future of African commerce.",
    tag: "Fintech",
    logo: "/images/logo-payroute-africa.png",
    alt: "PayRoute Africa — Cross-border Payment Infrastructure",
    offset: false,
    metrics: [
      { label: "Countries", value: "25+" },
      { label: "Transactions/mo", value: "8M+" },
    ],
  },
  {
    title: "Dawa Clinic",
    description:
      "AI-powered telehealth platform bringing quality healthcare to underserved communities across Africa. Real-time video consultations, symptom triage, pharmacy delivery, and EHR integration serving 1.5M+ patients.",
    tag: "HealthTech",
    logo: "/images/logo-dawa-clinic.png",
    alt: "Dawa Clinic — AI-powered Telehealth Platform",
    offset: true,
    metrics: [
      { label: "Patients Served", value: "1.5M+" },
      { label: "Clinics Connected", value: "340+" },
    ],
  },
  {
    title: "Event Space",
    description:
      "End-to-end event management and venue booking platform built for Africa's vibrant events industry. From weddings to conferences, manage ticketing, vendors, seating, and live streaming — all in one place.",
    tag: "EventTech",
    logo: "/images/logo-event-space.png",
    alt: "Event Space — Event Management & Venue Booking",
    offset: false,
    metrics: [
      { label: "Events Hosted", value: "12K+" },
      { label: "Venues Listed", value: "2K+" },
    ],
  },
  {
    title: "AgroSync",
    description:
      "Precision agritech platform leveraging satellite imagery, IoT sensors, and AI to help 50K+ African farmers optimize yields, manage irrigation, and access real-time market pricing for smarter farming decisions.",
    tag: "AgriTech",
    logo: "/images/logo-agrosync.png",
    alt: "AgroSync — Precision Farming Intelligence",
    offset: true,
    metrics: [
      { label: "Farmers Empowered", value: "50K+" },
      { label: "Yield Increase", value: "28%" },
    ],
  },
  {
    title: "EduLift Africa",
    description:
      "Adaptive e-learning platform delivering accredited courses, vocational training, and mentorship to 800K+ learners across the continent. AI-personalized curricula in 12 languages with offline-first mobile access.",
    tag: "EdTech",
    logo: "/images/logo-edulift.png",
    alt: "EduLift Africa — Adaptive E-Learning Platform",
    offset: false,
    metrics: [
      { label: "Active Learners", value: "800K+" },
      { label: "Languages", value: "12" },
    ],
  },
  {
    title: "SolarGrid",
    description:
      "Intelligent solar energy management platform optimizing off-grid and hybrid power systems across Africa. Real-time monitoring, predictive maintenance, and automated load balancing for 500+ installations.",
    tag: "CleanTech",
    logo: "/images/logo-solargrid.png",
    alt: "SolarGrid — Smart Solar Energy Management",
    offset: true,
    metrics: [
      { label: "Installations", value: "500+" },
      { label: "Energy Output", value: "120MW" },
    ],
  },
];

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "Deep contextual analysis to understand business objectives, user needs, and technical constraints. We conduct stakeholder interviews, competitive audits, and technical feasibility studies.",
    icon: "search",
    details: ["Stakeholder Interviews", "Technical Audit", "Market Analysis", "Feasibility Study"],
  },
  {
    num: "02",
    title: "Architecture",
    description:
      "Designing resilient system blueprints, data models, and interaction paradigms that serve as the foundation for scalable growth. Living documentation that evolves with your product.",
    icon: "grid_view",
    details: ["System Design", "Data Modeling", "API Contracts", "Security Blueprint"],
  },
  {
    num: "03",
    title: "Engineering",
    description:
      "Precision-driven execution utilizing cutting-edge stacks, automated testing, and robust CI/CD pipelines that ensure quality at velocity. Every line of code is reviewed, tested, and documented.",
    icon: "terminal",
    details: ["Agile Sprints", "Code Review", "Automated Testing", "CI/CD Pipelines"],
  },
  {
    num: "04",
    title: "Evolution",
    description:
      "Continuous monitoring, performance optimization, and strategic scaling post-deployment. We provide 24/7 observability and proactive incident response to ensure production excellence.",
    icon: "trending_up",
    details: ["Performance Monitoring", "Scaling Strategy", "Incident Response", "Continuous Optimization"],
  },
];

const TEAM_MEMBERS = [
  {
    name: "Chungu Chipimo Chama",
    role: "Founder & Managing Director",
    description:
      "Visionary leader with 15+ years in disruptive technology and product strategy. He drives StackOne's mission to engineer the extraordinary.",
    num: "01",
    image: "/images/team-elena-vance.png",
    alt: "Chungu Chipimo Chama — Founder & Managing Director",
    skills: ["Product Strategy", "Team Building", "Fundraising"],
  },
  {
    name: "Clivate Maiba",
    role: "Co-Founder / Director",
    description:
      "Systems architect specializing in distributed computing and high-precision engineering, with deep expertise in platforms that operate at massive scale.",
    num: "02",
    image: "/images/team-marcus-chen.png",
    alt: "Clivate Maiba — Co-Founder / Director",
    skills: ["Distributed Systems", "Cloud Architecture", "AI/ML"],
  },
];

// Every destination here exists: in-page sections or a working mailto.
const FOOTER_LINKS_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Expertise", href: "#expertise" },
      { label: "Selected work", href: "#ventures" },
      { label: "Approach", href: "#approach" },
      { label: "Technology", href: "#tech-stack" },
      { label: "Leadership", href: "#team" },
    ],
  },
  {
    title: "Start a conversation",
    links: [
      { label: "hello@thestackone.com", href: "mailto:hello@thestackone.com" },
      {
        label: "Brief a new project",
        href: "mailto:hello@thestackone.com?subject=New%20project%20enquiry",
      },
      {
        label: "Request a case study",
        href: "mailto:hello@thestackone.com?subject=Case%20study%20request",
      },
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <AuroraBackground />
      <div className="bg-grain" />
      <div id="hero-gradient" />
      <MouseGradient />
      <PremiumCursor />
      <ScrollProgress />

      {/* ====== NAVIGATION ====== */}
      <nav className="fixed top-0 z-50 w-full border-b border-black/[0.03] bg-surface/60 nav-blur transition-all duration-500">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:px-20">
          <a
            className="group flex items-center gap-3 text-xl font-bold tracking-[-0.03em] text-on-surface md:text-2xl"
            href="#top"
          >
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg shadow-sm ring-1 ring-black/[0.08] transition-all duration-300 group-hover:ring-primary/25">
              <img
                alt="StackOne Solutions Logo"
                className="h-full w-full object-cover"
                src="/images/stackone-mark.svg"
              />
            </span>
            <span className="whitespace-nowrap text-[13px] text-gradient-subtle sm:text-xl md:text-2xl">
              StackOne Solutions
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                className="group relative text-[10px] font-medium uppercase tracking-[0.2em] text-on-surface-variant/75 transition-colors duration-300 hover:text-on-surface"
                href={link.href}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Contact + primary action */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-black/[0.05] bg-black/[0.02] px-3 py-1.5 md:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
              </span>
              <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-on-surface-variant/60">
                Available
              </span>
            </div>
            <a
              href="mailto:hello@thestackone.com"
              className="hidden text-[10px] font-medium uppercase tracking-[0.15em] text-on-surface-variant/75 transition-colors duration-300 hover:text-on-surface sm:inline"
            >
              Contact
            </a>
            <a
              href="mailto:hello@thestackone.com"
              className="btn-primary relative z-10 hidden items-center justify-center rounded-lg px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-on-primary md:px-7 md:py-2.5 sm:inline-flex"
            >
              <span className="relative z-10">Start a project</span>
            </a>
            <button
              type="button"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.14] text-on-surface/70 transition-colors duration-300 hover:border-black/25 hover:text-on-surface md:hidden"
            >
              <span className="material-symbols-outlined text-[18px]">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`overflow-hidden border-t border-black/[0.06] bg-surface-container-lowest/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out md:hidden ${
            menuOpen ? "max-h-[420px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-black/[0.06] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-on-surface/70 transition-colors duration-300 hover:text-on-surface"
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:hello@thestackone.com"
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-5 inline-flex items-center justify-center rounded-lg px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-on-primary"
            >
              <span className="relative z-10">Start a project</span>
            </a>
          </div>
        </div>
      </nav>

      {/* ====== MAIN CONTENT ====== */}
      <main className="relative z-10 flex-1 pt-20">
        {/* ====== HERO ====== */}
        <section
          className="relative flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden"
          id="hero-section"
        >
          {/* Cinematic background film */}
          <div aria-hidden="true" className="hero-video-layer">
            <video
              autoPlay
              className="hero-video"
              disablePictureInPicture
              loop
              muted
              playsInline
              poster="/video/hero-poster.jpg"
              preload="metadata"
              tabIndex={-1}
            >
              <source src="/video/hero-bg.mp4" type="video/mp4" />
            </video>
            <div className="hero-video-scrim" />
          </div>

          <HeroParticles />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pb-8 pt-10 md:px-20 md:pb-10 md:pt-14">
            {/* Meta rail */}
            <div className="flex animate-fade-in items-center justify-between gap-4 border-b border-black/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-on-surface-variant/65">
                  Available for new engagements
                </span>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-on-surface-variant/45 sm:block">
                Nairobi · London · Remote
              </span>
            </div>

            {/* Main hero composition */}
            <div className="grid flex-1 grid-cols-1 items-center gap-12 py-10 md:py-14 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <h1 className="animate-slide-up-fade delay-100 text-[clamp(46px,7.4vw,102px)] font-bold leading-[0.92] tracking-[-0.055em] text-gradient-hero">
                  Engineering
                  <br />
                  the{" "}
                  <span className="editorial text-[1.04em] font-normal tracking-[-0.02em]">
                    extraordinary
                  </span>
                  <span className="text-on-surface-variant/35">.</span>
                </h1>

                <p className="mt-9 max-w-[32rem] animate-slide-up-fade text-[15px] font-light leading-[1.7] text-on-surface/85 delay-200 md:text-[17px]">
                  We design, build and scale innovative technology solutions — AI
                  systems, cloud infrastructure and full-stack software that turn
                  complex challenges into elegant, high-performance platforms.
                </p>

                <div className="mt-10 flex animate-slide-up-fade flex-col gap-3 delay-300 sm:flex-row sm:gap-4">
                  <a
                    className="btn-primary group relative z-10 inline-flex items-center justify-center gap-2 rounded-xl px-10 py-4 text-[10.5px] font-bold uppercase tracking-[0.2em] text-on-primary transition-all duration-400 ease-out hover:scale-[1.02]"
                    href="mailto:hello@thestackone.com"
                  >
                    <span className="relative z-10">Start a project</span>
                    <span className="material-symbols-outlined relative z-10 text-[15px] transition-transform duration-300 group-hover:translate-x-0.5">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-10 py-4 text-[10.5px] font-medium uppercase tracking-[0.2em] text-on-surface/70 transition-all duration-400 ease-out"
                    href="#ventures"
                  >
                    View selected work
                  </a>
                </div>
              </div>

              {/* Capability index */}
              <div className="hidden animate-slide-up-fade delay-300 lg:col-span-4 lg:col-start-9 lg:block">
                <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.22em] text-on-surface-variant/45">
                  What we do
                </p>
                <div className="border-t border-black/[0.12]">
                  {HERO_INDEX.map((item) => (
                    <a
                      key={item.num}
                      href="#expertise"
                      className="group flex items-center gap-4 border-b border-black/[0.12] py-4 transition-colors duration-300"
                    >
                      <span className="font-mono text-[9.5px] text-on-surface-variant/40">
                        {item.num}
                      </span>
                      <span className="flex-1 text-[13.5px] font-medium tracking-[-0.01em] text-on-surface/85 transition-colors duration-300 group-hover:text-on-surface">
                        {item.label}
                      </span>
                      <span className="material-symbols-outlined text-[15px] text-on-surface/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-on-surface/65">
                        arrow_outward
                      </span>
                    </a>
                  ))}
                </div>
                <p className="mt-5 max-w-[15rem] text-[11.5px] font-light leading-relaxed text-on-surface-variant/55">
                  Four practices, one integrated team — from first principle to
                  production at scale.
                </p>
              </div>
            </div>

            {/* Metrics rail */}
            <div className="flex animate-fade-in items-end justify-between gap-8 border-t border-black/[0.08] pt-6 delay-500">
              <div className="grid max-w-2xl flex-1 grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[22px] font-bold tabular-nums tracking-[-0.035em] text-on-surface/90 md:text-[26px]">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.value % 1 !== 0 ? 1 : 0}
                      />
                    </div>
                    <div className="mt-1.5 text-[8.5px] font-medium uppercase tracking-[0.16em] text-on-surface-variant/50">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="hidden items-center gap-3 pb-1 text-on-surface-variant/45 lg:flex">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em]">
                  Scroll
                </span>
                <span className="relative block h-9 w-px overflow-hidden bg-on-surface/15">
                  <span className="absolute inset-x-0 top-0 h-3 animate-scroll-line bg-on-surface/50" />
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Trust Marquee */}
        <TrustMarquee />

        {/* Manifesto band */}
        <StatementBand />

        {/* ====== EXPERTISE SECTION ====== */}
        <ExpertiseCarousel />

        <div className="section-divider" />

        {/* ====== VENTURES SECTION ====== */}
        <section className="relative px-6 py-24 md:px-20 md:py-36" id="ventures">
          <div className="mx-auto max-w-[1440px]">
            <ScrollReveal>
              <SectionHeading
                index="02"
                eyebrow="Selected work"
                title="Ventures we"
                accent="engineered"
                description="A curated selection of the technology solutions we've built — each one pushing the boundaries of what software can do."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
              {VENTURES.map((venture, i) => (
                <ScrollReveal
                  key={venture.title}
                  delay={i * 80}
                  direction="up"
                  distance={40}
                >
                  <div className={`group ${venture.offset ? "md:mt-16" : ""}`}>
                    <div className="relative mb-7 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-surface-container-high via-surface/80 to-surface-container-high ring-1 ring-black/[0.04]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-[60%] w-[60%] rounded-full bg-primary/[0.07] blur-[80px] transition-all duration-700 group-hover:bg-primary/[0.12]" />
                      </div>
                      <div className="relative z-10 flex aspect-square w-[45%] max-w-[200px] items-center justify-center overflow-hidden rounded-2xl border border-black/[0.06] bg-surface/40 p-4 shadow-2xl shadow-black/10 backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-black/[0.12]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={venture.logo}
                          alt={venture.alt}
                          className="h-full w-full object-contain drop-shadow-lg"
                        />
                      </div>
                      <div className="absolute inset-0 z-20 bg-gradient-to-t from-surface/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="absolute inset-x-5 bottom-5 z-30 flex translate-y-3 justify-end opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="rounded-md border border-black/[0.06] bg-surface/40 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-on-surface-variant/70 backdrop-blur-xl">
                          {venture.tag}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/[0.04] bg-surface-container-high p-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={venture.logo}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-contain"
                            />
                          </span>
                          <h3 className="text-[22px] font-bold tracking-[-0.02em] text-on-surface transition-colors duration-300 group-hover:text-primary md:text-2xl">
                            {venture.title}
                          </h3>
                        </div>
                        <p className="mb-5 text-[14px] font-light leading-relaxed text-on-surface-variant/65">
                          {venture.description}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
                          <div className="flex gap-8">
                            {venture.metrics.map((metric) => (
                              <div key={metric.label}>
                                <div className="text-lg font-bold tracking-tight text-on-surface/75">
                                  {metric.value}
                                </div>
                                <div className="text-[9px] font-medium uppercase tracking-[0.1em] text-on-surface-variant/55">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                          <a
                            href={`mailto:hello@thestackone.com?subject=${encodeURIComponent(
                              `Case study request — ${venture.title}`
                            )}`}
                            aria-label={`Request the ${venture.title} case study by email`}
                            className="group/study inline-flex items-center gap-1.5 border-b border-black/[0.12] pb-1 text-[9.5px] font-medium uppercase tracking-[0.16em] text-on-surface-variant/55 transition-colors duration-300 hover:border-black/30 hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-surface/40"
                          >
                            Request case study
                            <span aria-hidden="true" className="text-[11px] leading-none">
                              ↗
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ====== APPROACH SECTION ====== */}
        <section className="relative px-6 py-24 md:px-20 md:py-36" id="approach">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />

          <div className="relative z-10 mx-auto max-w-[1440px]">
            <ScrollReveal>
              <SectionHeading
                index="03"
                eyebrow="Methodology"
                title="How we"
                accent="work"
                description="A rigorous, multi-disciplinary method for delivering technology solutions — battle-tested across 200+ production builds."
              />
            </ScrollReveal>

            <div className="relative">
              <div className="absolute bottom-0 left-4 top-0 w-[1px] bg-gradient-to-b from-primary/20 via-black/[0.06] to-primary/20 md:hidden" />
              <div className="absolute left-[3%] top-[40px] hidden h-[1px] w-[94%] bg-gradient-to-r from-primary/15 via-black/[0.06] to-primary/15 md:block" />

              <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
                {APPROACH_STEPS.map((step, i) => (
                  <ScrollReveal key={step.num} delay={i * 80} direction="up" distance={30}>
                    <div className="approach-step group relative -m-4 rounded-xl p-4 pl-12 md:-m-6 md:p-6 md:pl-0 md:pt-16">
                      <div
                        className={`absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500 md:left-0 md:top-0 ${
                          i === 0
                            ? "border-2 border-primary bg-primary/15 shadow-[0_0_20px_rgba(23,21,15,0.18)]"
                            : "border-2 border-black/[0.06] bg-surface group-hover:border-primary/30 group-hover:bg-primary/5"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[12px] text-primary">
                          {step.icon}
                        </span>
                      </div>

                      <div className="mb-2 text-[46px] font-light leading-none text-on-surface/[0.07] transition-colors duration-500 group-hover:text-primary/10">
                        {step.num}
                      </div>
                      <h3 className="mb-3 text-lg font-semibold tracking-[-0.01em] text-on-surface transition-colors duration-300 group-hover:text-primary">
                        {step.title}
                      </h3>
                      <p className="mb-5 text-[13px] font-light leading-relaxed text-on-surface-variant/60">
                        {step.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {step.details.map((detail) => (
                          <span
                            key={detail}
                            className="inline-flex items-center rounded border border-black/[0.03] bg-black/[0.015] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-on-surface-variant/55 transition-all duration-500 group-hover:border-black/[0.06] group-hover:text-on-surface-variant/70"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ====== TECH STACK ====== */}
        <TechStack />

        <div className="section-divider" />

        {/* ====== TESTIMONIALS ====== */}
        <Testimonials />

        <div className="section-divider" />

        {/* ====== TEAM SECTION ====== */}
        <section className="relative overflow-hidden px-6 py-24 md:px-20 md:py-36" id="team">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.02] blur-[160px]" />

          <div className="relative z-10 mx-auto max-w-[1440px]">
            <ScrollReveal>
              <SectionHeading
                index="06"
                eyebrow="Our people"
                title="Leadership"
                accent="team"
                description="A small, senior team of engineers, designers and strategists united by one obsession: doing the work properly."
              />
            </ScrollReveal>

            <div className="grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
              {TEAM_MEMBERS.map((member, i) => (
                <ScrollReveal key={member.name} delay={i * 80} direction="up" distance={40}>
                  <SpotlightCard className="p-0">
                    <div className="group relative cursor-pointer p-1">
                      <div className="relative mb-0 aspect-[4/5] overflow-hidden rounded-[18px] grayscale transition-all duration-700 group-hover:grayscale-0">
                        <ParallaxImage
                          src={member.image}
                          alt={member.alt}
                          speed={0.05}
                          className="h-full w-full"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[#f4f1e8]/20 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <div className="absolute inset-x-4 bottom-4 z-20 flex translate-y-4 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          {["work", "link", "mail"].map((social) => (
                            <div
                              key={social}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.06] backdrop-blur-xl transition-colors duration-300 hover:bg-black/[0.12]"
                            >
                              <span className="material-symbols-outlined text-[14px] text-on-surface/60">
                                {social}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3 p-6 pt-5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold tracking-[-0.01em] text-on-surface transition-colors duration-300 group-hover:text-primary">
                            {member.name}
                          </h3>
                          <span className="font-mono text-[10px] text-on-surface/[0.12]">
                            {member.num}
                          </span>
                        </div>
                        <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-on-surface-variant/55">
                          {member.role}
                        </p>
                        <p className="text-[13px] font-light leading-relaxed text-on-surface-variant/60">
                          {member.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {member.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center rounded border border-black/[0.06] bg-black/[0.025] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-on-surface-variant/60 transition-all duration-500 group-hover:border-black/[0.1] group-hover:text-on-surface-variant/80"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ====== CTA SECTION ====== */}
        <section className="relative px-6 py-24 md:px-20 md:py-36" id="contact">
          <div className="mx-auto max-w-[1440px]">
            <ScrollReveal direction="none">
              <div className="glass-panel-elevated group relative overflow-hidden rounded-[32px] border-t border-t-primary/10 p-10 text-center md:p-24 lg:p-28">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-float-glow rounded-full bg-primary/[0.04] blur-[100px]" />
                <div
                  className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-float-glow rounded-full bg-primary/[0.02] blur-[100px]"
                  style={{ animationDelay: "3s" }}
                />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 animate-rotate-slow opacity-[0.03] md:h-[600px] md:w-[600px]">
                  <div className="h-full w-full rounded-full border border-dashed border-primary/50" />
                </div>

                <div className="relative z-10">
                  <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/[0.04] bg-black/[0.015] px-4 py-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-on-surface-variant/55">
                      Available for new projects
                    </span>
                  </div>

                  <h2 className="mx-auto mb-6 max-w-[16ch] text-[clamp(34px,6vw,68px)] font-bold leading-[1.02] tracking-[-0.05em] text-on-surface">
                    Let&apos;s build the{" "}
                    <span className="editorial font-normal text-gradient-subtle">
                      future
                    </span>
                    .
                  </h2>
                  <p className="mx-auto mb-12 max-w-xl text-[15px] font-light leading-relaxed text-on-surface-variant/70 md:text-lg">
                    Partner with StackOne Solutions to engineer your next technology
                    solution — from architecture and AI integration to cloud
                    deployment and scale.
                  </p>
                  <a
                    className="btn-primary relative z-10 inline-flex items-center justify-center gap-2 rounded-xl px-12 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-on-primary shadow-xl shadow-primary/15 transition-all duration-400 hover:scale-[1.02]"
                    href="mailto:hello@thestackone.com"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Start a project
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* ====== FOOTER ====== */}
      <footer className="relative z-10 overflow-hidden bg-[#17150f] text-[#f4f1e8]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-20">
          <div className="grid grid-cols-2 gap-10 border-b border-[#f4f1e8]/10 py-16 md:grid-cols-4 md:py-20">
            <div className="col-span-2">
              <div className="mb-5 flex items-center gap-2.5 text-xl font-bold tracking-[-0.02em]">
                <span className="h-8 w-8 overflow-hidden rounded-md ring-1 ring-[#f4f1e8]/15">
                  <img
                    alt="StackOne Solutions"
                    className="h-full w-full object-cover"
                    src="/images/stackone-mark.svg"
                  />
                </span>
                StackOne Solutions
              </div>
              <p className="mb-7 max-w-xs text-[13px] font-light leading-relaxed text-[#f4f1e8]/50">
                Innovative technology solutions, engineered end to end — AI, cloud
                infrastructure, and full-stack software for the world&apos;s most
                ambitious brands.
              </p>
              <a
                href="mailto:hello@thestackone.com?subject=New%20project%20enquiry"
                className="group inline-flex items-center gap-2 text-[13px] font-light text-[#f4f1e8]/60 transition-colors duration-300 hover:text-[#f4f1e8]"
              >
                hello@thestackone.com
              </a>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f4f1e8]/30">
                Nairobi · London — working worldwide
              </p>
            </div>

            {FOOTER_LINKS_COLUMNS.map((column) => (
              <div key={column.title}>
                <h4 className="mb-4 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#f4f1e8]/35">
                  {column.title}
                </h4>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        className="text-[13px] font-light text-[#f4f1e8]/55 transition-colors duration-300 hover:text-[#f4f1e8]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4f1e8]/50"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#f4f1e8]/10 py-6 md:flex-row md:items-center">
            <p className="text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#f4f1e8]/35">
              &copy; 2026 StackOne Solutions — All rights reserved
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#f4f1e8]/35 transition-colors duration-300 hover:text-[#f4f1e8]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4f1e8]/50"
            >
              Back to top
              <span aria-hidden="true" className="inline-block text-[11px] leading-none transition-transform duration-300 group-hover:-translate-y-0.5">
                ↑
              </span>
            </a>
          </div>

          <div aria-hidden="true" className="select-none pt-10">
            <div className="whitespace-nowrap text-[clamp(52px,13.2vw,196px)] font-bold leading-[0.78] tracking-[-0.06em] text-[#f4f1e8]/[0.07]">
              StackOne
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
