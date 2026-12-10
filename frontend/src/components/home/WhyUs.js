"use client";

import { useRef } from "react";
import Link from "next/link";
import { sora } from "@/components/home/fonts";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Layers,
  Target,
  MessagesSquare,
  ShieldCheck,
  Check,
  ArrowRight,
} from "lucide-react";


/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const CORE_REASONS = [
  {
    icon: Layers,
    title: "Connected Capabilities",
    badge: "Integrated teams",
    description:
      "AI, software, mobile, and cloud engineering work seamlessly under one team, eliminating handoff friction, delays, and misaligned goals.",
  },
  {
    icon: Target,
    title: "Solutions That Fit",
    badge: "Bespoke approach",
    description:
      "Every project is tailored specifically to each client's technical architecture, timeline constraints, and commercial growth objectives.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Collaboration",
    badge: "Direct communication",
    description:
      "Transparent project scopes, proactive sprint reviews, and direct communication with senior engineers and technical leads at every stage.",
  },
  {
    icon: ShieldCheck,
    title: "Built for the Long Term",
    badge: "Scalable architecture",
    description:
      "Maintainable, production-ready code, complete documentation, and structured ongoing support arrangements where agreed upon.",
  },
];

const PROMISES = [
  "AI, web, mobile, and cloud engineering under one unified team",
  "Realistic project planning with zero inflated claims or obscure jargon",
  "Direct collaboration with dedicated senior engineers and solution architects",
  "Strict adherence to modern, maintainable code standards and IP ownership",
];

/*
 * Three disciplines start apart and merge into one line, which then
 * becomes the spine the reasons hang from. Paths end at (0,180):
 * the left edge of the SVG, which sits exactly on the spine.
 */
const STRANDS = [
  { label: "AI & Automation", x: 15, d: "M60 0 C 60 95, 0 75, 0 180", stroke: "stroke-vectova-primary", dot: "bg-vectova-primary" },
  { label: "Web & Mobile", x: 50, d: "M200 0 C 200 115, 0 85, 0 180", stroke: "stroke-vectova-secondary", dot: "bg-vectova-secondary" },
  { label: "Cloud", x: 85, d: "M340 0 C 340 135, 0 95, 0 180", stroke: "stroke-vectova-ink", dot: "bg-vectova-ink" },
];

/* A row counts as "reached" once its top passes 60% down the viewport */
const REACHED_MARGIN = "100000px 0px -40% 0px";

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function WhyUs() {
  const reduce = useReducedMotion() ?? false;

  return (
    // No overflow-hidden: the left column is sticky.
    <section
      id="why-vectova"
      className="relative scroll-mt-20 border-t border-vectova-border bg-neutral-950 py-24 text-vectova-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: pinned statement */}
          <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
              Why Vectova
            </span>

            <h2
              className={`${sora.className} mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-vectova-ink`}
            >
              More Than a Vendor — A Technology Partner.
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-vectova-muted">
              We operate as an extension of your company, aligning AI, software, and cloud
              execution with your goals to build systems that keep paying off.
            </p>

            <Link
              href="#contact"
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-vectova-ink px-6 text-sm font-semibold text-neutral-950 transition-colors duration-200 hover:bg-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-vectova-primary focus-visible:ring-offset-2"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Right: converging strands → spine → reasons → promises */}
          <div className="lg:col-span-7">
            <Convergence reduce={reduce} />
            <ReasonsSpine reduce={reduce} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Three strands merging into one                                      */
/* ------------------------------------------------------------------ */

function Convergence({ reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} aria-hidden className="relative h-[228px]">
      {/* Everything is offset 20px so x=0 lands on the spine's centre */}
      <div className="absolute inset-y-0 left-5 right-0">
        {/* Discipline labels */}
        <div className="relative h-12">
          {STRANDS.map((s) => (
            <span
              key={s.label}
              style={{ left: `${s.x}%` }}
              className="absolute top-0 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-vectova-border bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-vectova-ink shadow-xs"
            >
              <span className={`h-2 w-2 rounded-full ${s.dot}`} />
              {s.label}
            </span>
          ))}
        </div>

        <svg
          viewBox="0 0 400 180"
          preserveAspectRatio="none"
          className="h-[180px] w-full overflow-visible"
        >
          {/* faint guides */}
          {STRANDS.map((s) => (
            <path
              key={`${s.label}-guide`}
              d={s.d}
              fill="none"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              className="stroke-vectova-border"
            />
          ))}
          {/* drawn on scroll */}
          {STRANDS.map((s) => (
            <motion.path
              key={s.label}
              d={s.d}
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={s.stroke}
              style={{ pathLength: reduce ? 1 : pathLength }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Spine with reasons                                                  */
/* ------------------------------------------------------------------ */

function ReasonsSpine({ reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });

  return (
    <div>
      <ol ref={ref} className="relative">
        {/* Track, plus a fill whose tip follows the 60% line; runs on to the final node */}
        <span aria-hidden className="absolute -bottom-5 left-5 top-0 w-0.5 -translate-x-1/2 bg-vectova-border" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
          className="absolute -bottom-5 left-5 top-0 w-0.5 origin-top -translate-x-1/2 bg-gradient-to-b from-vectova-primary to-vectova-secondary"
        />

        {CORE_REASONS.map((reason) => (
          <ReasonRow key={reason.title} reason={reason} reduce={reduce} />
        ))}
      </ol>

      <PromisesNode reduce={reduce} />
    </div>
  );
}

function ReasonRow({ reason, reduce }) {
  const ref = useRef(null);
  const reached = useInView(ref, { margin: REACHED_MARGIN });
  const active = reduce || reached;
  const Icon = reason.icon;

  return (
    <li ref={ref} className="relative flex gap-5 pb-8 sm:gap-6 sm:pb-10">
      <span
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
          active
            ? "border-vectova-primary bg-vectova-primary text-neutral-950 ring-4 ring-vectova-soft"
            : "border-vectova-border bg-neutral-950 text-vectova-muted"
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>

      <div
        className={`flex-1 rounded-2xl border p-6 transition-all duration-500 ${
          active
            ? "border-vectova-primary/25 bg-neutral-950 opacity-100 shadow-[0_20px_50px_-28px_rgb(255_255_255/0.45)]"
            : "border-vectova-border bg-vectova-surface opacity-55"
        }`}
      >
        <p className="text-sm font-semibold text-vectova-secondary">{reason.badge}</p>
        <h3
          className={`${sora.className} mt-1.5 text-xl font-bold tracking-[-0.015em] text-vectova-ink`}
        >
          {reason.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-vectova-muted">{reason.description}</p>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Where the line ends: the promises                                   */
/* ------------------------------------------------------------------ */

function PromisesNode({ reduce }) {
  const ref = useRef(null);
  const reached = useInView(ref, { margin: REACHED_MARGIN });
  const active = reduce || reached;

  return (
    <div ref={ref} className="relative flex gap-5 sm:gap-6">
      <span
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
          active
            ? "bg-vectova-ink text-neutral-950 ring-4 ring-vectova-soft"
            : "border-2 border-vectova-border bg-neutral-950 text-vectova-muted"
        }`}
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>

      <motion.div
        initial={false}
        animate={{ opacity: active ? 1 : 0.5, y: active ? 0 : 12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex-1 overflow-hidden rounded-3xl panel-elevated p-7 text-white sm:p-8"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/[0.08] blur-[90px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-10 h-52 w-52 rounded-full bg-white/[0.05] blur-[90px]"
        />

        <h3 className={`${sora.className} relative text-2xl font-bold tracking-[-0.02em]`}>
          What you can count on
        </h3>

        <ul className="relative mt-6 space-y-4">
          {PROMISES.map((promise, i) => (
            <motion.li
              key={promise}
              initial={false}
              animate={{ opacity: active ? 1 : 0, x: active ? 0 : -8 }}
              transition={{ duration: 0.4, delay: active && !reduce ? 0.15 + i * 0.08 : 0 }}
              className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
            >
              <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-white text-neutral-950">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {promise}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}