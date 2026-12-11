"use client";

import { useId, useRef, useState } from "react";
import { sora } from "@/components/home/fonts";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Search, Compass, Code, Rocket, Check } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import { useIsDesktop } from "@/hooks/useIsDesktop";


const PROCESS_ICONS = [Search, Compass, Code, Rocket];

/* Page scroll given to each stage, in vh */
const VH_PER_STEP = 70;

/* Dial geometry (SVG units) */
const SIZE = 400;
const C = SIZE / 2;
const R = 170;
const R_PCT = (R / SIZE) * 100; // radius as % of the dial box

const EASE = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Process() {
  const reduce = useReducedMotion() ?? false;
  const steps = SITE_CONFIG.processSteps;

  return (
    // No overflow-hidden on the section: it would break the sticky viewport.
    <section
      id="process"
      className="relative scroll-mt-20 border-t border-vectova-border bg-neutral-950 text-vectova-ink"
    >
      {reduce ? <StaticSteps steps={steps} /> : <PinnedDial steps={steps} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pinned dial                                                         */
/* ------------------------------------------------------------------ */

function PinnedDial({ steps }) {
  const isDesktop = useIsDesktop();
  const n = steps.length;
  const trackRef = useRef(null);
  const gradientId = useId();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Each stage owns one slice of the ring; the ring closes when the last stage is done
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    setActive((prev) => (prev === next ? prev : next));
  });

  // Glowing tip that rides the end of the fill
  const angle = useTransform(scrollYProgress, (p) => p * Math.PI * 2 - Math.PI / 2);
  const tipX = useTransform(angle, (a) => C + R * Math.cos(a));
  const tipY = useTransform(angle, (a) => C + R * Math.sin(a));

  const jumpTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * (i / n + 0.02), behavior: "smooth" });
  };

  const step = steps[active];
  const Icon = PROCESS_ICONS[active % PROCESS_ICONS.length];

  return (
    <>
      {/* Header above the pinned area on small screens */}
      {!isDesktop && (
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28 lg:hidden">
          <Header />
        </div>
      )}

      <div ref={trackRef} style={{ height: `${100 + n * VH_PER_STEP}vh` }} className="relative">
        <div className="sticky top-0 h-svh overflow-hidden">
          {/* Ambient glow */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-[10%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-vectova-primary/[0.06] blur-[140px]" />
          </div>

          <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-8 px-5 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left: header + active stage detail + stage list */}
            <div className="order-2 w-full lg:order-1 lg:col-span-5">
              {isDesktop && (
                <div className="hidden lg:block">
                  <Header />
                </div>
              )}

              <div className="relative min-h-[132px] lg:mt-10 lg:min-h-[150px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <p className="text-sm leading-relaxed text-vectova-muted sm:text-base">
                      {step.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-vectova-soft px-3 py-1.5 text-xs font-semibold text-vectova-primary">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      Clear milestone review
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Stage list (desktop) */}
              <ol className="mt-8 hidden gap-2 lg:grid lg:grid-cols-4">
                {steps.map((s, i) => {
                  const isActive = i === active;
                  const isDone = i < active;
                  return (
                    <li key={s.step}>
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-current={isActive ? "step" : undefined}
                        className="group w-full text-left focus:outline-none"
                      >
                        <span className="block h-1 w-full overflow-hidden rounded-full bg-vectova-border">
                          <span
                            className={`block h-full rounded-full bg-gradient-to-r from-vectova-primary to-vectova-secondary transition-all duration-500 ${
                              isActive || isDone ? "w-full" : "w-0"
                            }`}
                          />
                        </span>
                        <span
                          className={`mt-2.5 block text-xs font-semibold transition-colors group-hover:text-vectova-ink group-focus-visible:underline ${
                            isActive ? "text-vectova-ink" : "text-vectova-muted"
                          }`}
                        >
                          {s.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right: the dial */}
            <div className="order-1 flex w-full justify-center lg:order-2 lg:col-span-7">
              <div className="relative aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[520px]">
                <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="var(--color-vectova-primary)" />
                      <stop offset="100%" stopColor="var(--color-vectova-secondary)" />
                    </linearGradient>
                  </defs>

                  {/* Inner dashed ring */}
                  <circle
                    cx={C}
                    cy={C}
                    r={R - 34}
                    fill="none"
                    stroke="var(--color-vectova-border)"
                    strokeWidth={1}
                    strokeDasharray="2 6"
                  />
                  {/* Track */}
                  <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-vectova-border)" strokeWidth={3} />
                  {/* Fill, starting at 12 o'clock */}
                  <motion.circle
                    cx={C}
                    cy={C}
                    r={R}
                    fill="none"
                    stroke={`url(#${gradientId})`}
                    strokeWidth={5}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${C} ${C})`}
                    style={{ pathLength: scrollYProgress }}
                  />
                  {/* Tip */}
                  <motion.circle cx={tipX} cy={tipY} r={14} fill="var(--color-vectova-primary)" opacity={0.18} />
                  <motion.circle
                    cx={tipX}
                    cy={tipY}
                    r={6}
                    fill="#0A0A0A"
                    stroke="var(--color-vectova-primary)"
                    strokeWidth={3}
                  />
                </svg>

                {/* Stage nodes around the ring */}
                {steps.map((s, i) => {
                  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
                  const NodeIcon = PROCESS_ICONS[i % PROCESS_ICONS.length];
                  const reached = i <= active;
                  const isActive = i === active;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-label={`Stage ${s.step}: ${s.title}`}
                      style={{
                        left: `${50 + R_PCT * Math.cos(a)}%`,
                        top: `${50 + R_PCT * Math.sin(a)}%`,
                      }}
                      className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-vectova-primary focus-visible:ring-offset-2 sm:h-12 sm:w-12 ${
                        isActive
                          ? "scale-110 border-vectova-primary bg-vectova-primary text-neutral-950 shadow-lg shadow-black/40"
                          : reached
                            ? "border-vectova-primary bg-neutral-950 text-vectova-primary"
                            : "border-vectova-border bg-neutral-950 text-vectova-muted hover:border-vectova-muted"
                      }`}
                    >
                      <NodeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  );
                })}

                {/* Centre: active stage */}
                <div className="absolute inset-[24%] flex items-center justify-center text-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, scale: 0.92, filter: "blur(4px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex flex-col items-center"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-vectova-soft text-vectova-primary sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <span className="mt-3 text-xs font-semibold text-vectova-secondary sm:text-sm">
                        Stage {step.step} of {String(n).padStart(2, "0")}
                      </span>
                      <h3
                        className={`${sora.className} mt-1 text-2xl font-bold leading-tight tracking-[-0.03em] text-vectova-ink sm:text-3xl lg:text-4xl`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[16rem] text-xs font-medium leading-snug text-vectova-primary sm:text-sm">
                        {step.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Reduced-motion fallback                                             */
/* ------------------------------------------------------------------ */

function StaticSteps({ steps }) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Header />
      <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length];
          return (
            <li key={s.step} className="rounded-2xl border border-vectova-border bg-vectova-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-vectova-primary text-neutral-950">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-sm font-semibold text-vectova-secondary">Stage {s.step}</p>
              <h3 className={`${sora.className} mt-1 text-xl font-bold text-vectova-ink`}>{s.title}</h3>
              <p className="mt-2 text-sm font-medium text-vectova-primary">{s.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-vectova-muted">{s.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
        Our process
      </span>
      <h2
        className={`${sora.className} mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-vectova-ink`}
      >
        A Clear Path from Idea to Impact.
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-vectova-muted">
        A simple, predictable four-stage collaboration framework that aligns your team, protects
        timelines, and ensures production-grade results.
      </p>
    </div>
  );
}