"use client";

import { useRef, useState } from "react";
import { sora } from "@/components/home/fonts";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  useInView,
} from "framer-motion";
import {
  Bot,
  Code2,
  CloudCog,
  ArrowUpRight,
  Check,
  Zap,
  Workflow,
} from "lucide-react";
import Link from "next/link";


const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const PILLARS = [
  {
    key: "automate",
    title: "Automate",
    subtitle: "AI agents & intelligent workflows",
    description:
      "We design AI agents, chatbots, voice agents, and automated workflows that handle repetitive work, answer customers, and keep your systems in sync.",
    icon: Bot,
    linkText: "Explore AI & automation",
    href: "/services#ai-automation",
    points: ["AI & voice agents", "Workflow automation", "Knowledge assistants"],
    accent: {
      text: "text-neutral-100",
      solid: "bg-neutral-100",
      soft: "bg-neutral-900",
      glow: "bg-white/[0.08]",
      hover: "hover:bg-neutral-300",
    },
  },
  {
    key: "build",
    title: "Build",
    subtitle: "Websites, web apps & mobile apps",
    description:
      "From fast business websites to SaaS platforms and iOS & Android apps, we engineer production-grade products on clean, maintainable code.",
    icon: Code2,
    linkText: "Explore engineering",
    href: "/services#web-software",
    points: ["Business websites", "Web apps & SaaS", "iOS & Android apps"],
    accent: {
      text: "text-neutral-100",
      solid: "bg-neutral-100",
      soft: "bg-neutral-900",
      glow: "bg-white/[0.08]",
      hover: "hover:bg-neutral-300",
    },
  },
  {
    key: "scale",
    title: "Scale",
    subtitle: "Cloud infrastructure & DevOps",
    description:
      "We set up, migrate, and run your infrastructure on AWS, GCP, or Azure with CI/CD pipelines and monitoring, so everything stays fast as you grow.",
    icon: CloudCog,
    linkText: "Explore cloud services",
    href: "/services#cloud-devops",
    points: ["Cloud setup & migration", "CI/CD pipelines", "Monitoring"],
    accent: {
      text: "text-neutral-100",
      solid: "bg-neutral-100",
      soft: "bg-neutral-900",
      glow: "bg-white/[0.08]",
      hover: "hover:bg-neutral-300",
    },
  },
];

const HEADING = "The AI & Engineering Partner Built for Scale.";
const INTRO =
  "Vectova combines AI, software engineering, and cloud expertise to help businesses automate operations, build reliable digital products, and scale with confidence.";
const INTRO_HIGHLIGHTS = {
  automate: "text-neutral-100",
  build: "text-neutral-100",
  scale: "text-neutral-100",
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function About() {
  const reduce = useReducedMotion() ?? false;
  const stackRef = useRef(null);
  // Observe the whole heading: each word starts clipped by its mask, so the
  // words themselves never register as "in view".
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  // 0 → first card pinned, 1 → last card pinned
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.round(v * (PILLARS.length - 1));
    setActive((prev) => (prev === next ? prev : next));
  });

  const jumpTo = (index) => {
    const el = stackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + index * window.innerHeight;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    // NOTE: no overflow-hidden here — it would break position: sticky below.
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-neutral-800 bg-[#111111]/60 text-neutral-100"
    >
      {/* Soft dot grid, faded at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(rgb(163_163_163/0.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      {/* ---------- Intro ---------- */}
      <div className="relative mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <motion.span
          initial={reduce ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-950 px-3.5 py-1 text-sm font-semibold text-neutral-200 shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-100" />
          About Vectova
        </motion.span>

        <h2
          ref={headingRef}
          className={`${sora.className} mt-6 max-w-4xl text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-neutral-100`}
        >
          {HEADING.split(" ").map((word, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={reduce || headingInView ? { y: "0%" } : undefined}
                transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        <ScrollRevealText text={INTRO} reduce={reduce} />
      </div>

      {/* ---------- Sticky index + stacking cards ---------- */}
      <div className="relative mx-auto mt-20 max-w-7xl px-5 pb-24 sm:mt-28 sm:px-8 sm:pb-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-14">
          {/* Left: pinned index */}
          <aside className="self-start lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
            <h3
              className={`${sora.className} text-3xl font-bold leading-tight tracking-[-0.02em] text-neutral-100 sm:text-4xl`}
            >
              Three disciplines.
              <br />
              <span className="text-neutral-500">One partner.</span>
            </h3>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-neutral-400">
              AI, software, and cloud engineering under one roof, so what we automate and build is
              ready to run at scale from day one.
            </p>

            <nav aria-label="Our disciplines" className="relative mt-12 hidden lg:block">
              {/* track + scroll-linked fill */}
              <div className="absolute bottom-5 left-[19px] top-5 w-px bg-neutral-800" />
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="absolute bottom-5 left-[19px] top-5 w-px origin-top bg-neutral-100"
              />

              <ol className="space-y-7">
                {PILLARS.map((p, i) => {
                  const Icon = p.icon;
                  const isActive = i === active;
                  const isPast = i < active;
                  return (
                    <li key={p.key}>
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-current={isActive ? "step" : undefined}
                        className="group/idx relative flex w-full items-start gap-5 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
                      >
                        <span
                          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                            isActive
                              ? `${p.accent.solid} scale-110 border-transparent text-neutral-950 shadow-lg`
                              : isPast
                                ? "border-neutral-100 bg-neutral-950 text-neutral-100"
                                : "border-neutral-700 bg-neutral-950 text-neutral-500 group-hover/idx:border-neutral-500"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="pt-1.5">
                          <span
                            className={`${sora.className} block text-xl font-bold transition-colors duration-300 ${
                              isActive ? "text-neutral-100" : "text-neutral-500 group-hover/idx:text-neutral-400"
                            }`}
                          >
                            {p.title}
                          </span>
                          <span
                            className={`block overflow-hidden text-sm text-neutral-400 transition-all duration-500 ${
                              isActive ? "mt-1 max-h-10 opacity-100" : "max-h-0 opacity-0"
                            }`}
                          >
                            {p.subtitle}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          {/* Right: cards that pin and stack */}
          <div ref={stackRef} className="relative">
            {PILLARS.map((pillar, i) => (
              <PillarCard
                key={pillar.key}
                pillar={pillar}
                index={i}
                total={PILLARS.length}
                progress={scrollYProgress}
                reduce={reduce}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll-linked word reveal                                           */
/* ------------------------------------------------------------------ */

function ScrollRevealText({ text, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="relative mt-10 flex max-w-4xl flex-wrap text-[clamp(1.35rem,2.6vw,2.1rem)] font-medium leading-[1.35] tracking-[-0.01em] text-neutral-100"
    >
      {words.map((word, i) => {
        const clean = word.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <RevealWord
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            className={INTRO_HIGHLIGHTS[clean]}
            reduce={reduce}
          >
            {word}
          </RevealWord>
        );
      })}
    </p>
  );
}

function RevealWord({
  children,
  progress,
  range,
  className,
  reduce,
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={reduce ? undefined : { opacity }} className={`mr-[0.28em] ${className ?? ""}`}>
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Stacking card                                                       */
/* ------------------------------------------------------------------ */

function PillarCard({
  pillar,
  index,
  total,
  progress,
  reduce,
}) {
  const isLast = index === total - 1;
  const start = isLast ? 0 : index / (total - 1);
  const depth = total - 1 - index; // how many cards will land on top of this one

  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.05]);
  const shade = useTransform(progress, [start, 1], [0, depth * 0.1]);

  const Icon = pillar.icon;
  const Visual = VISUALS[pillar.key];

  return (
    <div className="sticky top-0 flex h-[100svh] items-center">
      <motion.article
        style={
          reduce
            ? { top: index * 20 }
            : { scale, top: `calc(-3vh + ${index * 26}px)` }
        }
        className="group relative w-full origin-top overflow-hidden rounded-[28px] border border-neutral-800 bg-neutral-950 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]"
      >
        <div className="grid md:grid-cols-[1.05fr_1fr]">
          {/* Copy */}
          <div className="flex flex-col justify-between p-6 sm:p-10">
            <div>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${pillar.accent.soft} ${pillar.accent.text}`}
              >
                <Icon className="h-5 w-5" />
              </span>

              <h3
                className={`${sora.className} mt-5 text-4xl font-bold tracking-[-0.035em] text-neutral-100 sm:mt-6 sm:text-5xl`}
              >
                {pillar.title}
                <span className={pillar.accent.text}>.</span>
              </h3>
              <p className="mt-2 text-sm font-semibold text-neutral-300">{pillar.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:mt-4 sm:text-[15px]">
                {pillar.description}
              </p>

              <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                {pillar.points.map((pt) => (
                  <li
                    key={pt}
                    className="rounded-full border border-neutral-800 bg-[#111111] px-3 py-1 text-xs font-medium text-neutral-400"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={pillar.href}
              className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-neutral-100 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 focus-visible:ring-offset-2 sm:mt-8 ${pillar.accent.hover}`}
            >
              {pillar.linkText}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Visual stage */}
          <div className="relative flex h-[200px] items-center justify-center overflow-hidden border-t border-white/5 bg-black md:h-auto md:border-l md:border-t-0 md:min-h-[460px]">
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:32px_32px]"
            />
            <div
              aria-hidden
              className={`absolute h-64 w-64 rounded-full blur-3xl ${pillar.accent.glow}`}
            />
            <div className="relative w-full origin-center scale-[0.68] px-8 md:scale-100">
              <Visual reduce={reduce} />
            </div>
          </div>
        </div>

        {/* Darkens the card as the next one slides over it */}
        {!reduce && !isLast && (
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </motion.article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Visuals — one per pillar                                            */
/* ------------------------------------------------------------------ */

const VISUALS = {
  automate: AutomateVisual,
  build: BuildVisual,
  scale: ScaleVisual,
};

const CODE_LINES = [
  { w: "64%", c: "bg-neutral-400/80", indent: 0 },
  { w: "46%", c: "bg-neutral-500", indent: 1 },
  { w: "72%", c: "bg-neutral-400/80", indent: 1 },
  { w: "38%", c: "bg-neutral-500", indent: 2 },
  { w: "56%", c: "bg-neutral-400/80", indent: 1 },
  { w: "28%", c: "bg-neutral-500", indent: 0 },
];

function BuildVisual({ reduce }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900/90 shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/80" />
          <span className="ml-3 text-[11px] text-neutral-400">agent-workflow.js</span>
        </div>
        <div className="space-y-3 p-5">
          {CODE_LINES.map((line, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-4 text-right text-[10px] text-neutral-500">{i + 1}</span>
              <div className="flex-1" style={{ paddingLeft: line.indent * 16 }}>
                <motion.span
                  className={`block h-2 rounded-full ${line.c}`}
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: line.w }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: EASE }}
                  style={reduce ? { width: line.w } : undefined}
                />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-3">
            <span className="w-4 text-right text-[10px] text-neutral-500">7</span>
            <motion.span
              className="block h-3.5 w-[2px] bg-neutral-300"
              animate={reduce ? undefined : { opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1, ease: EASE }}
        className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-full border border-white/10 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-900 shadow-xl"
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-700 text-white">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        Deployed to production
      </motion.div>
    </div>
  );
}

const FLOW = [
  { icon: Zap, label: "New enquiry received", meta: "Trigger" },
  { icon: Bot, label: "AI agent qualifies & replies", meta: "Agent" },
  { icon: Workflow, label: "CRM updated, team notified", meta: "Action" },
];

function AutomateVisual({ reduce }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative space-y-3">
        {/* connector line, drawn top to bottom */}
        <motion.span
          aria-hidden
          className="absolute bottom-8 left-[27px] top-8 w-px origin-top bg-gradient-to-b from-white/60 via-white/30 to-white/60"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        />
        {FLOW.map((step, i) => {
          const StepIcon = step.icon;
          return (
            <motion.div
              key={step.label}
              initial={reduce ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.25, ease: EASE }}
              className="relative flex items-center gap-4 rounded-xl border border-white/10 bg-neutral-900/90 p-3 shadow-2xl"
            >
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-white text-neutral-950">
                <StepIcon className="h-4 w-4" />
              </span>
              <span className="flex-1 text-[13px] font-medium text-neutral-100">{step.label}</span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                {step.meta}
              </span>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.1, ease: EASE }}
        className="absolute -bottom-9 -right-3 flex items-center gap-2 rounded-full border border-white/10 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-950 shadow-xl"
      >
        <span className="relative flex h-2 w-2">
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-neutral-950"
            animate={reduce ? undefined : { scale: [1, 2.2], opacity: [0.6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-neutral-950" />
        </span>
        Running 24/7
      </motion.div>
    </div>
  );
}

const BARS = [28, 40, 34, 55, 68, 86];

function ScaleVisual({ reduce }) {
  return (
    <div className="relative mx-auto w-full max-w-sm rounded-xl border border-white/10 bg-neutral-900/90 p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-neutral-400">Traffic handled</span>
        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 1.2, ease: EASE }}
          className="inline-flex items-center gap-1 rounded-full bg-neutral-700/15 px-2.5 py-1 text-[11px] font-semibold text-neutral-300"
        >
          <CloudCog className="h-3 w-3" />
          Auto-scaling
        </motion.span>
      </div>

      <div className="relative mt-5 flex h-40 items-end gap-3">
        {BARS.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-neutral-900/40 to-neutral-400/90"
            initial={reduce ? false : { height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE }}
            style={reduce ? { height: `${h}%` } : undefined}
          />
        ))}

        <svg
          aria-hidden
          viewBox="0 0 300 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <motion.path
            d="M0 140 C 40 128, 70 112, 110 116 S 170 80, 210 66 S 270 22, 300 12"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-neutral-500">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}