"use client";

import { useRef } from "react";
import Link from "next/link";
import { sora } from "@/components/home/fonts";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Bot, Layers, CloudCog, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";


const SOLUTION_ICONS = [Bot, Layers, CloudCog];
const VISUALS = [AutomationVisual, PlatformVisual, GrowthVisual];

/*
 * The problem each solution answers. Add a `challenge` field to each item in
 * SITE_CONFIG.solutions to write your own; these are used as fallbacks.
 */
const FALLBACK_CHALLENGES = [
  "Repetitive manual work is slowing your team down.",
  "Disconnected tools and legacy systems that won't scale.",
  "Infrastructure that slows down or breaks as you grow.",
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Solutions() {
  const reduce = useReducedMotion();
  const solutions = SITE_CONFIG.solutions;

  return (
    <section
      id="solutions"
      className="relative scroll-mt-20 overflow-hidden border-t border-vectova-border bg-neutral-950 py-24 text-vectova-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
              Solutions for your next move
            </span>
            <h2
              className={`${sora.className} mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-vectova-ink`}
            >
              What Do You Want to Make Possible?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-vectova-muted sm:text-lg">
              Choose the outcome that fits your immediate business priorities. We structure our
              multidisciplinary teams directly around your objective.
            </p>
          </div>

          {/* Legend: how to read the cards */}
          <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
            <span className="rounded-full border border-vectova-border bg-vectova-surface px-3.5 py-1.5 text-sm font-medium text-vectova-muted">
              Your challenge
            </span>
            <ArrowRight className="h-4 w-4 text-vectova-primary" />
            <span className="rounded-full bg-vectova-ink px-3.5 py-1.5 text-sm font-semibold text-neutral-950">
              Our solution
            </span>
          </div>
        </div>

        {/* Challenge → solution cards */}
        <div className="mt-14 space-y-6 sm:mt-16 sm:space-y-8">
          {solutions.map((item, idx) => (
            <SolutionWipe
              key={item.id}
              item={item}
              index={idx}
              challenge={item.challenge ?? FALLBACK_CHALLENGES[idx % FALLBACK_CHALLENGES.length]}
              reduce={reduce}
            />
          ))}
        </div>

        {/* Closing prompt */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-vectova-border bg-vectova-surface p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className={`${sora.className} text-xl font-bold tracking-[-0.02em] text-vectova-ink`}>
              Have a different challenge?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-vectova-muted">
              Tell us what&apos;s in the way and we&apos;ll shape the team and plan around it.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex h-12 flex-none items-center gap-2 rounded-full bg-vectova-primary px-6 text-sm font-semibold text-neutral-950 shadow-lg shadow-black/40 transition-colors hover:bg-vectova-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-vectova-primary focus-visible:ring-offset-2"
          >
            Describe your challenge
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* One card: the solution wipes across the challenge as you scroll     */
/* ------------------------------------------------------------------ */

function SolutionWipe({ item, index, challenge, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // starts as the card enters, finishes when its centre reaches mid-screen
    offset: ["start 0.8", "center 0.5"],
  });

  const clipPath = useTransform(scrollYProgress, (r) => `inset(0 ${(1 - r) * 100}% 0 0)`);
  const handleLeft = useTransform(scrollYProgress, (r) => `${r * 100}%`);
  const handleOpacity = useTransform(scrollYProgress, [0, 0.04, 0.92, 1], [0, 1, 1, 0]);

  const Icon = SOLUTION_ICONS[index % SOLUTION_ICONS.length];
  const Visual = VISUALS[index % VISUALS.length];

  return (
    <article ref={ref} className="relative overflow-hidden rounded-[28px]">
      {/* Both layers share one grid cell, so they line up exactly */}
      <div className="grid">
        {/* Layer 1: the challenge */}
        <div className="col-start-1 row-start-1 grid items-center gap-8 border border-vectova-border bg-[#0d0d0d] p-7 sm:p-10 md:grid-cols-[1.2fr_1fr] rounded-[28px]">
          <div>
            <span className="inline-flex rounded-full border border-vectova-border bg-neutral-950 px-3 py-1 text-xs font-semibold text-vectova-muted">
              The challenge
            </span>
            <p
              className={`${sora.className} mt-5 max-w-md text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.03em] text-vectova-ink/55`}
            >
              {challenge}
            </p>
          </div>
          <div className="relative mx-auto aspect-[10/7] w-full max-w-xs">
            <Visual solved={false} />
          </div>
        </div>

        {/* Layer 2: the solution, revealed left → right */}
        <motion.div
          style={reduce ? undefined : { clipPath }}
          className="relative col-start-1 row-start-1 grid items-center gap-8 overflow-hidden rounded-[28px] panel-elevated p-7 text-white sm:p-10 md:grid-cols-[1.2fr_1fr]"
        >
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/[0.08] blur-[100px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-white/[0.05] blur-[100px]" />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-950">
                <Icon className="h-3.5 w-3.5" />
                The solution
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/70">
                {item.badge}
              </span>
            </div>

            <h3
              className={`${sora.className} mt-5 text-[clamp(1.6rem,2.8vw,2.3rem)] font-bold leading-[1.1] tracking-[-0.03em]`}
            >
              {item.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-neutral-300 sm:text-base">{item.summary}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">{item.description}</p>

            <Link
              href={item.serviceLink}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-vectova-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-vectova-ink"
            >
              View relevant services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative mx-auto aspect-[10/7] w-full max-w-xs">
            <Visual solved />
          </div>
        </motion.div>
      </div>

      {/* The wipe edge */}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ left: handleLeft, opacity: handleOpacity }}
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-vectova-primary shadow-[0_0_24px_rgb(255_255_255/0.35)]"
        >
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-vectova-primary text-neutral-950 shadow-lg shadow-black/40 ring-4 ring-neutral-950">
            <ArrowRight className="h-4 w-4" />
          </span>
        </motion.div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Visuals: a "messy" and a "solved" state for each outcome            */
/* ------------------------------------------------------------------ */

const GREY = "#404040";
const GREY_DARK = "#525252";

function Svg({ children }) {
  return (
    <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full" aria-hidden>
      {children}
    </svg>
  );
}

/* Automation: scattered manual tasks → a tidy, checked-off queue */
function AutomationVisual({ solved }) {
  if (!solved) {
    const tasks = [
      { x: 18, y: 18, w: 110, r: -6 },
      { x: 60, y: 46, w: 90, r: 5 },
      { x: 24, y: 74, w: 120, r: -3 },
      { x: 70, y: 100, w: 80, r: 7 },
    ];
    return (
      <Svg>
        {tasks.map((t, i) => (
          <g key={i} transform={`rotate(${t.r} ${t.x + t.w / 2} ${t.y + 9})`}>
            <rect x={t.x} y={t.y} width={t.w} height="18" rx="6" fill="#161616" stroke={GREY} />
            <rect x={t.x + 8} y={t.y + 7} width={t.w * 0.5} height="4" rx="2" fill={GREY} />
          </g>
        ))}
        <circle cx="170" cy="28" r="14" fill="none" stroke={GREY_DARK} strokeWidth="2" />
        <path d="M170 20 V28 L176 32" stroke={GREY_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="20" y={16 + i * 28} width="160" height="20" rx="7" fill="rgb(255 255 255 / 0.08)" stroke="rgb(255 255 255 / 0.15)" />
          <circle cx="34" cy={26 + i * 28} r="6" fill="var(--color-vectova-primary)" />
          <path d={`M31 ${26 + i * 28} l2 2 l4 -4`} stroke="#0A0A0A" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="48" y={24 + i * 28} width={90 - i * 12} height="4" rx="2" fill="rgb(255 255 255 / 0.75)" />
        </g>
      ))}
    </Svg>
  );
}

/* Platform: disconnected blocks → one aligned stack */
function PlatformVisual({ solved }) {
  if (!solved) {
    return (
      <Svg>
        <rect x="16" y="20" width="56" height="36" rx="8" fill="#161616" stroke={GREY} transform="rotate(-8 44 38)" />
        <rect x="120" y="14" width="60" height="34" rx="8" fill="#161616" stroke={GREY} transform="rotate(6 150 31)" />
        <rect x="40" y="88" width="58" height="34" rx="8" fill="#161616" stroke={GREY} transform="rotate(4 69 105)" />
        <rect x="128" y="84" width="52" height="38" rx="8" fill="#161616" stroke={GREY} transform="rotate(-5 154 103)" />
        <path d="M74 40 L96 50" stroke={GREY_DARK} strokeWidth="2" strokeDasharray="4 5" />
        <path d="M150 52 L146 70" stroke={GREY_DARK} strokeWidth="2" strokeDasharray="4 5" />
        <path d="M72 86 L84 70" stroke={GREY_DARK} strokeWidth="2" strokeDasharray="4 5" />
      </Svg>
    );
  }
  const layers = [
    { y: 84, fill: "rgb(255 255 255 / 0.12)" },
    { y: 58, fill: "var(--color-vectova-secondary)" },
    { y: 32, fill: "var(--color-vectova-primary)" },
  ];
  return (
    <Svg>
      {layers.map((l, i) => (
        <path
          key={i}
          d={`M100 ${l.y} L170 ${l.y + 18} L100 ${l.y + 36} L30 ${l.y + 18} Z`}
          fill={l.fill}
          stroke="rgb(255 255 255 / 0.35)"
        />
      ))}
    </Svg>
  );
}

/* Scale: a flat, wobbling line → capacity bars and a line that climb */
function GrowthVisual({ solved }) {
  const bars = solved ? [30, 44, 40, 62, 80, 100] : [40, 34, 42, 30, 38, 33];
  return (
    <Svg>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={20 + i * 28}
          y={124 - h}
          width="18"
          height={h}
          rx="4"
          fill={solved ? (i === bars.length - 1 ? "var(--color-vectova-primary)" : "rgb(255 255 255 / 0.18)") : "#161616"}
          stroke={solved ? "none" : GREY}
        />
      ))}
      {solved ? (
        <>
          <path d="M28 92 C 60 86, 80 70, 104 64 S 150 34, 178 18" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="178" cy="18" r="5" fill="#FFFFFF" />
        </>
      ) : (
        <path d="M28 74 C 50 66, 64 84, 86 76 S 120 66, 140 80 S 166 72, 178 78" stroke={GREY_DARK} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 5" />
      )}
    </Svg>
  );
}