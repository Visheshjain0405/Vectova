"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sora } from "@/components/home/fonts";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import {
  Bot,
  Code2,
  Smartphone,
  CloudCog,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";


const SERVICE_ICONS = {
  "ai-automation": Bot,
  "web-software": Code2,
  "mobile-apps": Smartphone,
  "cloud-devops": CloudCog,
};

const TITLE = "End-to-End Digital Solutions.";
const INTRO =
  "From AI automation to web, mobile, and cloud, we bring together the engineering businesses need to build, launch, and scale.";

/* Left gutter that lines the rail up with the max-w-7xl container */
const GUTTER = "px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]";

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Services() {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef(null);
  const railRef = useRef(null);

  // Pinned horizontal scroll only on large screens with motion allowed.
  // Everyone else gets a native swipeable rail.
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState(undefined);
  const distance = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const measure = () => {
      const isPinned = mq.matches && !reduce;
      setPinned(isPinned);
      const rail = railRef.current;
      if (!isPinned || !rail) {
        distance.set(0);
        setHeight(undefined);
        return;
      }
      const d = Math.max(0, rail.offsetWidth - document.documentElement.clientWidth);
      distance.set(d);
      setHeight(d + window.innerHeight);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (railRef.current) ro.observe(railRef.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [reduce, distance]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Vertical scroll → horizontal travel
  const x = useTransform([scrollYProgress, distance], ([p, d]) => -p * d);

  // Cards lean slightly with scroll speed, then settle
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skewX = useTransform(velocity, [-2500, 0, 2500], [3, 0, -3], { clamp: true });

  // Watermark icons drift against the rail for depth
  const drift = useTransform(scrollYProgress, [0, 1], [50, -50]);

  // Hint fades as soon as the rail starts moving
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Compact title bar takes over once the big intro has slid off screen
  const barOpacity = useTransform(scrollYProgress, [0.1, 0.18], [0, 1]);
  const barY = useTransform(scrollYProgress, [0.1, 0.18], [-10, 0]);
  const total = SITE_CONFIG.services.length;
  const [current, setCurrent] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const n = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));
    setCurrent((prev) => (prev === n ? prev : n));
  });

  return (
    <section
      ref={sectionRef}
      id="services"
      style={pinned && height ? { height } : undefined}
      // No overflow-hidden here: it would break the sticky viewport.
      className="relative scroll-mt-20 border-t border-vectova-border bg-neutral-950 py-24 text-vectova-ink sm:py-28 lg:py-0"
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden"
            : "relative"
        }
      >
        {/* Ambient glow */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-vectova-primary/[0.06] blur-[140px]" />
          <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-vectova-secondary/[0.06] blur-[140px]" />
        </div>

        {/* Pinned title bar: keeps the section's title visible while the cards travel */}
        {pinned && (
          <motion.div
            style={{ opacity: barOpacity, y: barY }}
            className="pointer-events-none absolute inset-x-0 top-24 z-10"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  Our services
                </span>
                <span className={`${sora.className} text-xl font-bold tracking-[-0.02em] text-white`}>
                  {TITLE}
                </span>
              </div>
              <span className="font-mono text-sm text-neutral-400">
                <span className="text-white">{String(current).padStart(2, "0")}</span> /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        )}

        {/* Header for small screens / no pinning */}
        {!pinned && (
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionIntro />
          </div>
        )}

        {/* Rail */}
        <div
          className={
            pinned
              ? ""
              : "mt-12 overflow-x-auto pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          <motion.div
            ref={railRef}
            style={pinned ? { x } : undefined}
            className={`flex w-max items-stretch gap-5 lg:gap-6 ${GUTTER}`}
          >
            {pinned && (
              <div className="flex w-[440px] shrink-0 flex-col justify-center pr-10">
                <SectionIntro />
                <motion.p
                  style={{ opacity: hintOpacity }}
                  className="mt-10 inline-flex items-center gap-3 text-sm font-medium text-vectova-muted"
                >
                  Scroll to explore
                  <motion.span
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-vectova-border bg-neutral-950"
                  >
                    <ArrowRight className="h-4 w-4 text-vectova-primary" />
                  </motion.span>
                </motion.p>
              </div>
            )}

            {SITE_CONFIG.services.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                skewX={pinned ? skewX : undefined}
                drift={pinned ? drift : undefined}
              />
            ))}

            <CustomTeamPanel skewX={pinned ? skewX : undefined} />
          </motion.div>
        </div>

        {/* Progress */}
        {pinned && (
          <div className="mx-auto mt-10 w-full max-w-7xl px-8">
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-vectova-border">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-vectova-primary to-vectova-secondary"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Intro block                                                         */
/* ------------------------------------------------------------------ */

function SectionIntro() {
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
        Our services
      </span>
      <h2
        className={`${sora.className} mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-vectova-ink`}
      >
        {TITLE}
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-vectova-muted">{INTRO}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Service card                                                        */
/* ------------------------------------------------------------------ */

function ServiceCard({
  service,
  index,
  skewX,
  drift,
}) {
  const Icon = SERVICE_ICONS[service.id] ?? Code2;
  // Alternate the two brand tints so neighbours read as distinct
  const tint = index % 2 === 0 ? "bg-vectova-soft" : "bg-vectova-soft-cyan";
  const accent = index % 2 === 0 ? "text-vectova-primary" : "text-vectova-secondary";

  return (
    <motion.article
      style={skewX ? { skewX } : undefined}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex w-[82vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-vectova-border bg-neutral-950 transition-[border-color,box-shadow] duration-300 focus-within:border-vectova-primary hover:border-vectova-primary/40 hover:shadow-[0_28px_60px_-28px_rgb(255_255_255/0.45)] lg:h-[500px] lg:w-[380px]"
    >
      {/* Tinted top band */}
      <div className={`relative h-40 shrink-0 overflow-hidden ${tint}`}>
        <motion.div
          aria-hidden
          style={drift ? { x: drift } : undefined}
          className={`absolute -bottom-10 -right-6 opacity-[0.12] ${accent}`}
        >
          <Icon className="h-44 w-44" strokeWidth={1.25} />
        </motion.div>

        <span
          className={`absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-950 bg-neutral-950 shadow-sm transition-colors duration-300 group-hover:bg-vectova-primary group-hover:text-neutral-950 ${accent}`}
        >
          <Icon className="h-6 w-6" />
        </span>

        <span className={`absolute bottom-5 left-6 text-sm font-semibold ${accent}`}>
          {service.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3
          className={`${sora.className} text-2xl font-bold leading-tight tracking-[-0.02em] text-vectova-ink`}
        >
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-vectova-muted">{service.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {service.capabilities.map((cap) => (
            <li
              key={cap}
              className="rounded-full border border-vectova-border bg-vectova-surface px-3 py-1 text-xs font-medium text-vectova-ink/80"
            >
              {cap}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Link
            href={service.href}
            // ::after stretches the link over the whole card so the card is clickable
            className="inline-flex items-center gap-2 border-t border-vectova-border pt-4 text-sm font-semibold text-vectova-primary transition-colors after:absolute after:inset-0 after:content-[''] hover:text-vectova-primary-hover focus:outline-none"
          >
            View {service.title}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Closing panel                                                       */
/* ------------------------------------------------------------------ */

function CustomTeamPanel({ skewX }) {
  return (
    <motion.div
      style={skewX ? { skewX } : undefined}
      className="relative flex w-[82vw] max-w-[420px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl panel-elevated p-8 text-white lg:h-[500px] lg:w-[420px]"
    >
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.08] blur-[90px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-white/[0.05] blur-[90px]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative">
        {/* Six service icons merging into one team */}
        <div className="flex -space-x-2">
          {Object.values(SERVICE_ICONS).map((Icon, i) => (
            <span
              key={i}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-neutral-900 bg-white/10 text-white backdrop-blur"
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
        </div>

        <h3 className={`${sora.className} mt-8 text-2xl font-bold leading-tight sm:text-3xl`}>
          Need a multi-disciplinary team or a specialized combination?
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-white/70">
          Whether you need a full product engineering squad, a dedicated AI automation build, or a
          cloud migration, we shape the right team around your exact goals.
        </p>
      </div>

      <Link
        href="#contact"
        className="relative mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-vectova-ink"
      >
        Discuss your project
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}