"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { sora } from "@/components/home/fonts";
import { ArrowUpRight } from "lucide-react";


// Same condition as the `pin` variant in globals.css.
const PIN_QUERY =
  "(min-width: 768px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

function usePinned() {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return pinned;
}

export default function Hero() {
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const pinned = usePinned();

  // Pinned: progress runs 0 → 1 over the hero's extra scroll track (header is 72px tall).
  // Unpinned: progress runs while the hero scrolls out of view.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: pinned ? ["start 72px", "end end"] : ["start start", "end start"],
  });

  // Phase 1 (zoom in): copy pushes toward the viewer and dissolves; the grid dollies in.
  const contentScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.22]);
  const contentBlur = useTransform(scrollYProgress, [0.05, 0.45], ["blur(0px)", "blur(10px)"]);
  const pinnedOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const gridScale = useTransform(scrollYProgress, [0, 1], [1, 1.7]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  // Phase 2 (goes down): the whole stage recedes as the next section slides over it.
  const stageScale = useTransform(scrollYProgress, [0.35, 1], [1, 0.9]);
  const stageY = useTransform(scrollYProgress, [0.35, 1], [0, 48]);
  const stageRadius = useTransform(scrollYProgress, [0.35, 0.7], [0, 32]);
  const dim = useTransform(scrollYProgress, [0.4, 1], [0, 0.65]);

  // Unpinned fallback (phones, short screens): gentle drift and fade.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const animate = !reduce;
  const contentStyle = !animate
    ? undefined
    : pinned
      ? { scale: contentScale, opacity: pinnedOpacity, filter: contentBlur }
      : { y: contentY, opacity: contentOpacity };

  return (
    // Pinned: a 2× tall track; the stage sticks under the header while the page scrolls through it.
    <section ref={trackRef} className="relative pin:h-[calc(200svh-9rem)]">
    <motion.div
      style={animate && pinned ? { scale: stageScale, y: stageY, borderRadius: stageRadius } : undefined}
      className="relative isolate origin-top overflow-hidden bg-neutral-950 text-[#FAFAFA] pt-14 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 lg:pb-32 pin:sticky pin:top-18 pin:flex pin:h-[calc(100svh-4.5rem)] pin:flex-col pin:justify-center pin:py-0"
    >
      {/* ========================================================================= */}
      {/* Bespoke Geometric & Vector Construction Background Pattern              */}
      {/* ========================================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        <motion.svg
          style={!animate ? undefined : pinned ? { scale: gridScale, opacity: gridOpacity } : { y: gridY }}
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Fine architectural drafting grid */}
            <pattern
              id="hero-grid-pattern"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#262626"
                strokeWidth="1"
                strokeOpacity="0.75"
              />
            </pattern>

            {/* Linear gradient mask to keep the center headline area clean & airy */}
            <radialGradient
              id="center-clearance-mask"
              cx="50%"
              cy="45%"
              r="45%"
              fx="50%"
              fy="45%"
            >
              <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#0A0A0A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="1" />
            </radialGradient>

            <mask id="grid-mask">
              <rect width="100%" height="100%" fill="url(#center-clearance-mask)" />
            </mask>
          </defs>

          {/* Precision Grid across the canvas with center clearance */}
          <rect
            width="100%"
            height="100%"
            fill="url(#hero-grid-pattern)"
            mask="url(#grid-mask)"
          />

          {/* ================================================================= */}
          {/* Left Flank: Vector Architecture & Precision Drafting Linework     */}
          {/* ================================================================= */}
          <g className="hidden lg:block">
            {/* Vertical primary datum line */}
            <line x1="80" y1="0" x2="80" y2="100%" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="144" y1="40" x2="144" y2="480" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />

            {/* Corner Drafting Vector Bracket */}
            <path
              d="M 64 120 L 64 64 L 120 64"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="1.5"
            />
            {/* Royal blue anchor point */}
            <rect x="61.5" y="61.5" width="5" height="5" fill="#FAFAFA" />
            <rect x="117.5" y="61.5" width="5" height="5" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1" />
            <rect x="61.5" y="117.5" width="5" height="5" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1" />

            {/* Architectural 45-degree ray */}
            <line x1="80" y1="200" x2="220" y2="340" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="220" y1="340" x2="260" y2="340" stroke="#FAFAFA" strokeWidth="1.5" />
            <circle cx="260" cy="340" r="2.5" fill="#FAFAFA" />

            {/* Monospace Drafting Reference Callout */}
            <text
              x="88"
              y="220"
              fontFamily="monospace"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.15em"
              fill="#8A8A8A"
            >
              SYS.01 // ARCHITECTURE
            </text>

            {/* Dimension ticks */}
            <line x1="75" y1="260" x2="85" y2="260" stroke="#525252" strokeWidth="1" />
            <line x1="75" y1="300" x2="85" y2="300" stroke="#525252" strokeWidth="1" />
            <line x1="75" y1="340" x2="85" y2="340" stroke="#525252" strokeWidth="1" />

            {/* Geometric Drafting Frame */}
            <rect
              x="50"
              y="380"
              width="60"
              height="60"
              fill="none"
              stroke="#262626"
              strokeWidth="1"
            />
            <line x1="50" y1="440" x2="110" y2="380" stroke="#262626" strokeWidth="1" />
            <rect x="107.5" y="377.5" width="5" height="5" fill="#FAFAFA" />
          </g>

        </motion.svg>

        {/* Right flank lives in its own right-anchored SVG so its coordinates resolve */}
        <svg className="absolute right-0 top-0 hidden h-full w-[300px] lg:block" xmlns="http://www.w3.org/2000/svg">
          {/* ================================================================= */}
          {/* Right Flank: Structural Grid Coordinates & Vector Linework */}
          {/* ================================================================= */}
          <g>
            {/* Vertical primary datum line */}
            <line x1="220" y1="0" x2="220" y2="100%" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="156" y1="60" x2="156" y2="500" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />

            {/* Corner Drafting Vector Bracket */}
            <path
              d="M 236 120 L 236 64 L 180 64"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="1.5"
            />
            {/* Royal blue anchor point */}
            <rect x="233.5" y="61.5" width="5" height="5" fill="#FAFAFA" />
            <rect x="177.5" y="61.5" width="5" height="5" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1" />
            <rect x="233.5" y="117.5" width="5" height="5" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1" />

            {/* Vector Arc & Tangent */}
            <path
              d="M 220 260 A 80 80 0 0 1 140 340"
              fill="none"
              stroke="#3A3A3A"
              strokeWidth="1"
            />
            <line x1="140" y1="340" x2="80" y2="340" stroke="#FAFAFA" strokeWidth="1.5" />
            <rect x="137.5" y="337.5" width="5" height="5" fill="#FAFAFA" />

            {/* Monospace Drafting Reference Callout */}
            <text
              x="90"
              y="220"
              fontFamily="monospace"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.15em"
              fill="#8A8A8A"
            >
              SCALE.02 // PRODUCTION
            </text>

            {/* Precision Dimension Ticks */}
            <line x1="215" y1="260" x2="225" y2="260" stroke="#525252" strokeWidth="1" />
            <line x1="215" y1="300" x2="225" y2="300" stroke="#525252" strokeWidth="1" />
            <line x1="215" y1="340" x2="225" y2="340" stroke="#525252" strokeWidth="1" />

            {/* Small Modular Orthogonal Accent */}
            <rect
              x="170"
              y="380"
              width="50"
              height="50"
              fill="none"
              stroke="#262626"
              strokeWidth="1"
            />
            <circle cx="195" cy="405px" r="2" fill="#FAFAFA" />
          </g>
        </svg>

        {/* Soft overhead spotlight */}
        <div className="absolute left-1/2 top-0 h-[620px] w-[1100px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(50%_55%_at_50%_0%,rgb(255_255_255/0.09),transparent_70%)]" />

        {/* Clean top hairline border */}
        <div className="absolute inset-x-0 top-0 h-px bg-[#262626]" />
      </div>

      {/* ========================================================================= */}
      {/* Hero Content & Editorial Composition                                      */}
      {/* ========================================================================= */}
      <motion.div
        style={contentStyle}
        className="relative mx-auto w-full max-w-4xl px-5 sm:px-8 text-center"
      >
        {/* Eyebrow: Editorial uppercase, clean letterspacing */}
        <div className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FAFAFA]" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FAFAFA]">
            AI &times; Software &times; Cloud
          </span>
        </div>

        {/* Main Headline: Deep navy with authoritative weight contrast */}
        <h1
          className={`${sora.className} mt-6 text-[clamp(2.35rem,5.5vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#FAFAFA]`}
        >
          <span className="hero-rise inline-block [animation-delay:120ms]">Build Smarter.</span>
          <br className="hidden sm:inline" />{" "}
          <span className="hero-rise inline-block [animation-delay:220ms]">Automate More.</span>
          <br />
          <span className="hero-rise inline-block bg-gradient-to-b from-[#A3A3A3] to-[#525252] bg-clip-text text-transparent [animation-delay:320ms]">
            Scale Faster.
          </span>
        </h1>

        {/* Supporting Description: Clean editorial typography */}
        <p className="hero-rise mx-auto mt-6 max-w-2xl [animation-delay:440ms] text-[16px] leading-relaxed text-[#A3A3A3] sm:text-[18px]">
          We build AI agents, automation workflows, websites, mobile apps, and cloud infrastructure that help businesses work smarter and scale faster.
        </p>

        {/* Primary & Secondary Call-to-Action Buttons */}
        <div className="hero-rise mt-8 sm:mt-9 flex flex-col [animation-delay:540ms] items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="#contact"
            className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] px-7 text-[15px] font-semibold text-neutral-950 transition-all duration-200 hover:bg-[#D4D4D4] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAFA]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#services"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#3A3A3A] bg-neutral-950 px-7 text-[15px] font-semibold text-[#FAFAFA] transition-all duration-200 hover:border-[#525252] hover:bg-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAFA]"
          >
            <span>Explore Services</span>
            <span className="text-neutral-500">&rarr;</span>
          </a>
        </div>

        {/* Trust Indicators: Structured editorial format with subtle dividers */}
        <div className="hero-rise mt-12 sm:mt-14 pt-8 border-t border-[#262626] [animation-delay:660ms]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-left">
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold text-[#FAFAFA] mt-0.5">01</span>
              <div>
                <p className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
                  Full Code &amp; IP Ownership
                </p>
                <p className="mt-1 text-[12px] text-[#8A8A8A] leading-normal">
                  You own 100% of the repositories, assets, and deployment pipelines.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t sm:border-t-0 sm:border-l border-[#262626] pt-3 sm:pt-0 sm:pl-6">
              <span className="font-mono text-xs font-bold text-[#FAFAFA] mt-0.5">02</span>
              <div>
                <p className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
                  Production-Grade Engineering
                </p>
                <p className="mt-1 text-[12px] text-[#8A8A8A] leading-normal">
                  Tested, documented code on modern stacks, built to be maintained.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t sm:border-t-0 sm:border-l border-[#262626] pt-3 sm:pt-0 sm:pl-6">
              <span className="font-mono text-xs font-bold text-[#FAFAFA] mt-0.5">03</span>
              <div>
                <p className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
                  Cloud-Ready From Day One
                </p>
                <p className="mt-1 text-[12px] text-[#8A8A8A] leading-normal">
                  Deployed on AWS, GCP, or Azure with CI/CD and monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* Bespoke Vector Spline Bottom Composition (Replaces generic wave)          */}
      {/* ========================================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none select-none"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 lg:h-20 block"
        >
          {/* Architectural Drafting Coordinates along transition */}
          <line x1="0" y1="90" x2="1440" y2="90" stroke="#3A3A3A" strokeWidth="1" />

          {/* Layer 1: Background Vector Drafting Spline (Hairline Gray) */}
          <path
            d="M 0 55 C 320 20, 560 75, 880 40 C 1140 10, 1340 60, 1440 45"
            stroke="#3A3A3A"
            strokeWidth="1"
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
          />

          {/* Layer 2: Mid Harmonic Spline (Refined slate outline) */}
          <path
            d="M 0 70 C 400 35, 680 85, 1020 50 C 1220 25, 1360 65, 1440 55"
            stroke="#525252"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />

          {/* Layer 3: Distinctive Royal Blue Vector Spline with control nodes */}
          <path
            d="M 0 82 C 360 45, 720 90, 1080 60 C 1260 45, 1380 75, 1440 68"
            stroke="#FAFAFA"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />

          {/* Vector Control Nodes along the primary spline */}
          <circle cx="360" cy="56" r="3" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1.5" />
          <circle cx="720" cy="78" r="3" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1.5" />
          <circle cx="1080" cy="62" r="3" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1.5" />

          {/* Layer 4: Clean Structural Base Transition into TechMarquee */}
          <path
            d="M 0 88 C 420 72, 840 92, 1440 85 L 1440 90 L 0 90 Z"
            fill="#111111"
          />
          <path
            d="M 0 88 C 420 72, 840 92, 1440 85"
            stroke="#262626"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      {/* Dims the stage as it recedes under the next section */}
      {animate && pinned && (
        <motion.div
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />
      )}
    </motion.div>
    </section>
  );
}