"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sora } from "@/components/home/fonts";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import { useIsDesktop } from "@/hooks/useIsDesktop";


/* Matches --color-vectova-ink, and a light slate for unlit items */
const LIT = "#FAFAFA";
const UNLIT = "#3A3A3A";

/* How much page scroll each skill gets, in vh */
const VH_PER_SKILL = 28;

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Expertise() {
  const reduce = useReducedMotion() ?? false;
  const skills = SITE_CONFIG.expertiseList;

  return (
    // No overflow-hidden on the section: it would break the sticky viewport.
    <section
      id="expertise"
      className="relative scroll-mt-20 border-t border-vectova-border bg-vectova-surface text-vectova-ink"
    >
      {reduce ? <StaticList skills={skills} /> : <PinnedList skills={skills} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pinned, scroll-driven list                                          */
/* ------------------------------------------------------------------ */

function PinnedList({ skills }) {
  const isDesktop = useIsDesktop();
  const total = skills.length;
  const trackRef = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Continuous position: 0 = first skill lit, total-1 = last skill lit
  const position = useTransform(scrollYProgress, (p) => p * (total - 1));

  // Measure each item's centre so long names that wrap still line up
  const centers = useRef([]);
  const measured = useMotionValue(0);
  useEffect(() => {
    const measure = () => {
      centers.current = itemRefs.current.map((el) =>
        el ? el.offsetTop + el.offsetHeight / 2 : 0,
      );
      measured.set(measured.get() + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measured, total]);

  // Slide the list so the lit item's centre sits on the window's midline
  const y = useTransform([position, measured], ([pos]) => {
    const c = centers.current;
    if (!c.length) return 0;
    const i = Math.min(Math.floor(pos), total - 1);
    const t = pos - i;
    const a = c[i];
    const b = c[Math.min(i + 1, total - 1)];
    return -(a + (b - a) * t);
  });

  const [active, setActive] = useState(0);
  useMotionValueEvent(position, "change", (v) => {
    const next = Math.min(total - 1, Math.max(0, Math.round(v)));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <>
      {/* Header above the pinned area on small screens */}
      {!isDesktop && (
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28 lg:hidden">
          <Header />
        </div>
      )}

      <div
        ref={trackRef}
        style={{ height: `${100 + (total - 1) * VH_PER_SKILL}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="mx-auto grid h-full max-w-7xl px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: statement, counter, link */}
            {isDesktop && (
              <div className="hidden flex-col justify-center lg:col-span-5 lg:flex">
                <Header />

                <div className="mt-12">
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`${sora.className} relative inline-block h-[3.25rem] w-[4.5rem] overflow-hidden text-5xl font-bold leading-none tracking-[-0.04em] text-vectova-primary`}
                    >
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span
                          key={active}
                          initial={{ y: "100%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "-100%" }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-x-0 bottom-0"
                        >
                          {String(active + 1).padStart(2, "0")}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="text-sm font-medium text-vectova-muted">
                      of {String(total).padStart(2, "0")} specializations
                    </span>
                  </div>

                  <div className="mt-4 h-[3px] w-full max-w-xs overflow-hidden rounded-full bg-vectova-border">
                    <motion.div
                      style={{ scaleX: scrollYProgress }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-vectova-primary to-vectova-secondary"
                    />
                  </div>
                </div>

                <Footer className="mt-12" />
              </div>
            )}

            {/* Right: the big list window */}
            <div className="relative h-full lg:col-span-7">
              {/* Faint midline where the lit skill sits */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-vectova-primary/0 via-vectova-primary/15 to-vectova-primary/0"
              />

              <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_28%,black_72%,transparent)]">
                <motion.ul ref={listRef} style={{ y }} className="absolute left-0 right-0 top-1/2">
                  {skills.map((skill, i) => (
                    <SkillLine
                      key={skill}
                      skill={skill}
                      index={i}
                      position={position}
                      setRef={(el) => {
                        itemRefs.current[i] = el;
                      }}
                    />
                  ))}
                </motion.ul>
              </div>

              {/* Mobile counter */}
              <div className="absolute bottom-8 left-0 right-0 lg:hidden">
                <p className="text-sm font-medium text-vectova-muted">
                  <span className="font-semibold text-vectova-primary">
                    {String(active + 1).padStart(2, "0")}
                  </span>{" "}
                  / {String(total).padStart(2, "0")}
                </p>
                <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-vectova-border">
                  <motion.div
                    style={{ scaleX: scrollYProgress }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-vectova-primary to-vectova-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer below the pinned area on small screens */}
      {!isDesktop && (
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:hidden">
          <Footer />
        </div>
      )}
    </>
  );
}

function SkillLine({
  skill,
  index,
  position,
  setRef,
}) {
  // 0 when this is the lit item, growing as it moves away
  const distance = useTransform(position, (p) => Math.abs(p - index));

  const color = useTransform(distance, [0, 0.6], [LIT, UNLIT]);
  const x = useTransform(distance, [0, 1], [0, -10]);
  const scale = useTransform(distance, [0, 1], [1, 0.94]);
  const barScale = useTransform(distance, [0, 0.5], [1, 0]);

  return (
    <li ref={setRef} className="relative flex items-center gap-4 py-2.5 sm:gap-6 sm:py-3">
      <motion.span
        aria-hidden
        style={{ scaleX: barScale }}
        className="h-[3px] w-6 flex-none origin-left rounded-full bg-vectova-primary sm:w-10"
      />
      <motion.span
        style={{ color, x, scale }}
        className={`${sora.className} origin-left text-[clamp(1.75rem,5vw,3.6rem)] font-bold leading-[1.1] tracking-[-0.035em]`}
      >
        {skill}
      </motion.span>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Reduced-motion fallback: same look, no pinning                      */
/* ------------------------------------------------------------------ */

function StaticList({ skills }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Header />
        <Footer className="mt-10" />
      </div>
      <ul className="lg:col-span-7">
        {skills.map((skill) => (
          <li
            key={skill}
            className={`${sora.className} border-b border-vectova-border py-3 text-[clamp(1.5rem,3.6vw,2.6rem)] font-bold tracking-[-0.03em] text-vectova-ink`}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
        Our expertise
      </span>
      <h2
        className={`${sora.className} mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-vectova-ink`}
      >
        AI, Software &amp; Cloud. One Team.
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-vectova-muted">
        Focused specializations across AI, web, mobile, and cloud that let us take your product
        from first idea to production and beyond.
      </p>
    </div>
  );
}

function Footer({ className = "" }) {
  return (
    <div className={`border-t border-vectova-border pt-5 ${className}`}>
      <p className="text-sm leading-relaxed text-vectova-muted">
        Complementary disciplines working together across one coordinated production workflow.
      </p>
      <Link
        href="/services"
        className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-vectova-primary transition-colors hover:text-vectova-primary-hover focus:outline-none focus-visible:underline"
      >
        View full services overview
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}