"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { sora } from "@/components/home/fonts";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";


const EASE = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const SHOWCASE_ITEMS = [
  {
    id: "ai-video",
    group: "video",
    category: "AI Video Production",
    title: "Promotional Brand Concept",
    description:
      "Concept demonstration showcasing AI-assisted visual sequencing, photorealistic lighting, and dynamic camera choreography for modern product announcements.",
    span: "lg:col-span-2",
    Preview: VideoPreview,
  },
  {
    id: "product-ad",
    group: "ads",
    category: "Product Advertisement Concepts",
    title: "High-ROAS Acquisition Creative",
    description:
      "Visual advertising layout engineered for high conversion rates across Instagram, Meta, and LinkedIn with high-contrast messaging hierarchy.",
    span: "",
    Preview: AdPreview,
  },
  {
    id: "social-creatives",
    group: "ads",
    category: "Social Media Creatives",
    title: "Narrative Content Framework",
    description:
      "Cohesive social carousels and narrative story graphics designed to maintain distinctive visual brand recall across organic channels.",
    span: "",
    Preview: SocialPreview,
  },
  {
    id: "branding-design",
    group: "branding",
    category: "Branding & Graphic Design",
    title: "Technology Identity System",
    description:
      "Geometric identity explorations, custom token palettes, and typography matrices built for next-generation digital businesses.",
    span: "lg:col-span-2",
    Preview: BrandPreview,
  },
  {
    id: "campaign-visuals",
    group: "campaign",
    category: "Digital Campaign Visuals",
    title: "Omnichannel Launch Collateral",
    description:
      "Integrated visual suite including web hero banners, promotional display ads, and email headers built with synchronized art direction.",
    span: "sm:col-span-2 lg:col-span-3",
    Preview: CampaignPreview,
  },
];

const FILTERS = [
  { id: "all", label: "All formats" },
  { id: "video", label: "AI video" },
  { id: "ads", label: "Ads & social" },
  { id: "branding", label: "Branding" },
  { id: "campaign", label: "Campaigns" },
];

/*
 * Zoom collage: every tile is centred, then nudged by its own offset.
 * As you scroll, each tile scales by its own factor, so the centre tile
 * fills the screen while the others fly out past the edges.
 */
const COLLAGE = [
  {
    id: "ai-video",
    scale: 4,
    tile: "w-[72vw] h-[24vh] sm:w-[25vw] sm:h-[25vh]",
  },
  {
    id: "product-ad",
    scale: 5,
    tile: "-top-[28vh] left-[6vw] w-[46vw] h-[20vh] sm:-top-[30vh] sm:left-[5vw] sm:w-[35vw] sm:h-[30vh]",
  },
  {
    id: "social-creatives",
    scale: 6,
    tile: "hidden sm:block sm:-top-[10vh] sm:-left-[25vw] sm:w-[20vw] sm:h-[45vh]",
  },
  {
    id: "branding-design",
    scale: 5,
    tile: "hidden sm:block sm:left-[27.5vw] sm:w-[25vw] sm:h-[25vh]",
  },
  {
    id: "campaign-visuals",
    scale: 6,
    tile: "top-[28vh] -left-[8vw] w-[52vw] h-[20vh] sm:top-[27.5vh] sm:left-[5vw] sm:w-[20vw] sm:h-[25vh]",
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function CreativeShowcase() {
  const reduce = useReducedMotion();

  return (
    // No overflow-hidden on the section: it would break the sticky zoom intro.
    <section
      id="creative-studio"
      className="relative scroll-mt-20 border-t border-vectova-border bg-vectova-surface text-vectova-ink"
    >
      {reduce ? (
        <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
          <StaticHeader />
        </div>
      ) : (
        <ZoomIntro />
      )}

      <Gallery reduce={reduce} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pinned zoom intro                                                   */
/* ------------------------------------------------------------------ */

function ZoomIntro() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const videoUiOpacity = useTransform(scrollYProgress, [0.2, 0.55], [1, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.62, 0.9], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.62, 0.9], [28, 0]);

  return (
    <div ref={trackRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {COLLAGE.map((c) => (
          <CollageTile
            key={c.id}
            config={c}
            progress={scrollYProgress}
            uiOpacity={c.id === "ai-video" ? videoUiOpacity : undefined}
          />
        ))}

        {/* Start: hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-neutral-950 px-3.5 py-1 text-sm font-semibold text-vectova-primary shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
            Creative studio
          </span>
          <span className="text-xs font-medium text-vectova-muted">Scroll to step inside</span>
        </motion.div>

        {/* End: headline over the full-screen scene */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-sm font-semibold text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Creative studio
            </span>
            <h2
              className={`${sora.className} mt-6 text-[clamp(2.6rem,7vw,6rem)] font-bold leading-[1] tracking-[-0.045em] text-white`}
            >
              Ideas Deserve to Be Seen.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              A visual showcase of AI-generated videos, advertising concepts, branding assets, and
              digital campaign creatives developed by our creative studio.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function CollageTile({ config, progress, uiOpacity }) {
  const scale = useTransform(progress, [0, 1], [1, config.scale]);
  const item = SHOWCASE_ITEMS.find((i) => i.id === config.id);
  const Preview = item.Preview;

  return (
    <motion.div
      style={{ scale }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div
        className={`relative overflow-hidden rounded-xl shadow-[0_30px_70px_-30px_rgb(0_0_0/0.95)] ring-1 ring-white/10 ${config.tile}`}
      >
        <Preview uiOpacity={uiOpacity} />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Filterable bento gallery                                            */
/* ------------------------------------------------------------------ */

function Gallery({ reduce }) {
  const [filter, setFilter] = useState("all");
  const items =
    filter === "all" ? SHOWCASE_ITEMS : SHOWCASE_ITEMS.filter((i) => i.group === filter);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h3
          className={`${sora.className} text-2xl font-bold tracking-[-0.02em] text-vectova-ink sm:text-3xl`}
        >
          Browse the studio
        </h3>

        <div role="tablist" aria-label="Filter creative work" className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-vectova-primary focus-visible:ring-offset-2 ${
                  isActive ? "text-neutral-950" : "text-vectova-muted hover:text-vectova-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="creative-filter-pill"
                    transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                    className="absolute inset-0 rounded-full bg-vectova-primary shadow-sm shadow-black/40"
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <ShowcaseCard key={item.id} item={item} reduce={reduce} />
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-10 text-center text-xs text-vectova-muted">
        All visual examples are studio concepts and illustrative prototypes, shown this way to
        protect client confidentiality.
      </p>
    </div>
  );
}

function ShowcaseCard({ item, reduce }) {
  const Preview = item.Preview;

  return (
    <motion.article
      layout
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, clipPath: "inset(10% 10% 10% 10% round 24px)" }
      }
      whileInView={
        reduce ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }
      }
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduce ? 0.2 : 0.8, ease: EASE }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-vectova-border bg-neutral-950 transition-[border-color,box-shadow] duration-300 hover:border-vectova-primary/40 hover:shadow-[0_28px_60px_-30px_rgb(255_255_255/0.12)] ${item.span}`}
    >
      {/* Preview, settles from a slight zoom as it reveals */}
      <div className="relative h-60 overflow-hidden sm:h-72">
        <motion.div
          initial={reduce ? false : { scale: 1.18 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <Preview />
          </div>
        </motion.div>
        <span className="absolute right-3 top-3 rounded-full bg-neutral-950/90 px-2.5 py-1 text-[11px] font-semibold text-vectova-ink shadow-xs backdrop-blur">
          Concept
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-vectova-primary">{item.category}</p>
        <h4
          className={`${sora.className} mt-1.5 text-xl font-bold tracking-[-0.02em] text-vectova-ink`}
        >
          {item.title}
        </h4>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-vectova-muted">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-vectova-border pt-4 text-sm">
          <span className="text-vectova-muted">Concept work</span>
          <Link
            href="#contact"
            className="inline-flex items-center gap-1 font-semibold text-vectova-primary transition-colors hover:text-vectova-primary-hover focus:outline-none focus-visible:underline"
          >
            Commission a project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Reduced-motion header                                               */
/* ------------------------------------------------------------------ */

function StaticHeader() {
  return (
    <div className="max-w-3xl">
      <span className="inline-flex items-center gap-2 rounded-full border border-vectova-primary/20 bg-vectova-soft px-3.5 py-1 text-sm font-semibold text-vectova-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-primary" />
        Creative studio
      </span>
      <h2
        className={`${sora.className} mt-5 text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-vectova-ink`}
      >
        Ideas Deserve to Be Seen.
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-vectova-muted">
        A visual showcase of AI-generated videos, advertising concepts, branding assets, and digital
        campaign creatives developed by our creative studio.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Illustrative previews (sized in % so they work at any tile size)    */
/* ------------------------------------------------------------------ */

function VideoPreview({ uiOpacity }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_90%_at_30%_20%,#1f1f1f,#080808_70%)]">
      <div className="absolute -left-[10%] top-[5%] h-[80%] w-[55%] rounded-full bg-white/[0.12] blur-3xl" />
      <div className="absolute -bottom-[15%] -right-[5%] h-[75%] w-[50%] rounded-full bg-white/[0.06] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,rgb(10_10_10/0.75))]" />

      <motion.div style={uiOpacity ? { opacity: uiOpacity } : undefined} className="absolute inset-0">
        <span className="absolute left-[5%] top-[8%] rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
          AI render
        </span>
        <div className="absolute left-1/2 top-1/2 flex aspect-square h-[24%] min-h-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-950 shadow-2xl shadow-black/60">
          <Play className="h-[42%] w-[42%] translate-x-[8%] fill-current" />
        </div>
        <div className="absolute bottom-[8%] left-[5%] right-[5%] flex items-center gap-3">
          <span className="text-[10px] font-medium text-white/80">0:12</span>
          <span className="relative h-1 flex-1 rounded-full bg-white/25">
            <span className="absolute inset-y-0 left-0 w-[40%] rounded-full bg-white" />
          </span>
          <span className="text-[10px] font-medium text-white/80">0:30</span>
        </div>
      </motion.div>
    </div>
  );
}

function AdPreview() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-vectova-soft">
      <div className="flex aspect-[4/5] h-[84%] flex-col overflow-hidden rounded-[8%/6.5%] bg-neutral-950 shadow-xl ring-1 ring-vectova-border">
        <div className="flex items-center gap-2 px-[7%] py-[5%]">
          <span className="aspect-square h-3 rounded-full bg-vectova-primary" />
          <span className="h-1.5 w-[35%] rounded-full bg-vectova-ink/70" />
          <span className="ml-auto text-[8px] font-medium text-vectova-muted">Sponsored</span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-vectova-primary to-vectova-secondary">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[22%] bg-neutral-950/30 ring-1 ring-neutral-950/40" />
          <div className="absolute left-1/2 top-1/2 aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-full bg-neutral-950/80" />
        </div>
        <div className="flex items-center gap-2 px-[7%] py-[6%]">
          <div className="flex-1 space-y-1">
            <span className="block h-1.5 w-[80%] rounded-full bg-vectova-ink/80" />
            <span className="block h-1.5 w-[55%] rounded-full bg-vectova-border" />
          </div>
          <span className="rounded-full bg-vectova-primary px-2 py-1 text-[8px] font-semibold text-neutral-950">
            Shop now
          </span>
        </div>
      </div>
    </div>
  );
}

function SocialPreview() {
  const posts = [
    "from-vectova-primary to-vectova-secondary",
    "from-vectova-ink to-vectova-primary",
    "from-vectova-secondary to-neutral-700",
  ];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6%] bg-vectova-soft-cyan">
      <div className="flex w-full items-center justify-center gap-[3%] px-[6%]">
        {posts.map((g, i) => (
          <div
            key={i}
            className={`relative aspect-square overflow-hidden rounded-[12%] bg-gradient-to-br shadow-lg ring-1 ring-neutral-950/50 ${g} ${
              i === 1 ? "w-[34%]" : "w-[26%] opacity-90"
            }`}
          >
            <span className="absolute bottom-[12%] left-[12%] h-[7%] w-[55%] rounded-full bg-neutral-950/80" />
            <span className="absolute bottom-[26%] left-[12%] h-[7%] w-[35%] rounded-full bg-neutral-950/50" />
          </div>
        ))}
      </div>
      <div className="flex gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-secondary/40" />
        <span className="h-1.5 w-4 rounded-full bg-vectova-secondary" />
        <span className="h-1.5 w-1.5 rounded-full bg-vectova-secondary/40" />
      </div>
    </div>
  );
}

function BrandPreview() {
  const swatches = [
    { c: "bg-vectova-ink", hex: "#FAFAFA" },
    { c: "bg-vectova-secondary", hex: "#A3A3A3" },
    { c: "bg-neutral-700", hex: "#404040" },
    { c: "bg-neutral-950 ring-1 ring-vectova-border", hex: "#0A0A0A" },
  ];
  return (
    <div className="absolute inset-0 flex items-center gap-[8%] bg-neutral-950 px-[8%] bg-[radial-gradient(var(--color-vectova-border)_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="flex flex-1 flex-col items-start gap-[10%]">
        <div className="relative aspect-square w-[34%] min-w-10">
          <span className="absolute inset-0 rotate-12 rounded-[22%] bg-vectova-primary" />
          <span className="absolute inset-[18%] -rotate-12 rounded-[22%] bg-vectova-secondary/90 mix-blend-multiply" />
        </div>
        <span
          className={`${sora.className} text-[clamp(2rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.05em] text-vectova-ink`}
        >
          Aa
        </span>
      </div>
      <div className="flex w-[38%] flex-col gap-2">
        {swatches.map((s) => (
          <div key={s.hex} className="flex items-center gap-2">
            <span className={`aspect-[2/1] w-[45%] rounded-md ${s.c}`} />
            <span className="text-[10px] font-medium text-vectova-muted">{s.hex}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampaignPreview() {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-[3%] bg-vectova-surface p-[4%]">
      {/* Hero banner */}
      <div className="relative col-span-2 overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10">
        <div className="absolute -right-[10%] -top-[30%] h-[120%] w-[60%] rounded-full bg-white/[0.12] blur-3xl" />
        <div className="relative flex h-full flex-col justify-center gap-2 p-[7%]">
          <span className="h-2 w-[55%] rounded-full bg-white" />
          <span className="h-2 w-[38%] rounded-full bg-white/60" />
          <span className="mt-2 w-fit rounded-full bg-vectova-primary px-3 py-1 text-[9px] font-semibold text-neutral-950">
            Launch day
          </span>
        </div>
      </div>
      {/* Display ad + email header */}
      <div className="grid grid-rows-2 gap-[6%]">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-vectova-secondary to-vectova-primary">
          <span className="absolute bottom-[14%] left-[10%] h-1.5 w-[60%] rounded-full bg-neutral-950/85" />
        </div>
        <div className="flex flex-col justify-center gap-1.5 rounded-xl bg-neutral-950 p-[10%] ring-1 ring-vectova-border">
          <span className="h-1.5 w-[40%] rounded-full bg-vectova-primary" />
          <span className="h-1.5 w-[80%] rounded-full bg-vectova-ink/70" />
          <span className="h-1.5 w-[60%] rounded-full bg-vectova-border" />
        </div>
      </div>
    </div>
  );
}