"use client";

import { sora } from "@/components/home/fonts";
import { motion } from "framer-motion";
import { Zap, Sparkles, TrendingUp, CheckCircle } from "lucide-react";


const OUTCOMES_DATA = [
  {
    icon: Zap,
    badge: "Efficiency & Automation",
    stat: "40%",
    statLabel: "Manual hours eliminated",
    title: "Automate repetitive workflows",
    description:
      "Deploy intelligent AI agents, custom API pipelines, and autonomous scripts that eliminate operational bottlenecks and cut turnaround times.",
    tag: "AI + Systems",
  },
  {
    icon: Sparkles,
    badge: "Customer Experience",
    stat: "3.2x",
    statLabel: "User engagement growth",
    title: "Build products that convert",
    description:
      "Intuitive, blazing-fast web and mobile applications designed with precision UI/UX, instant page responsiveness, and high conversion flow.",
    tag: "Next.js + Mobile",
  },
  {
    icon: TrendingUp,
    badge: "Scalability & Resilience",
    stat: "99.9%",
    statLabel: "Operational uptime",
    title: "Scalable cloud foundation",
    description:
      "Modernize your architecture with cloud-native DevOps, automated CI/CD pipelines, and secure infrastructure designed to handle peak demand.",
    tag: "Cloud + DevOps",
  },
];

export default function Outcomes() {
  return (
    <section className="relative overflow-hidden border-t border-neutral-800 bg-neutral-950 py-24 text-neutral-100 sm:py-32">
      {/* Background soft blue glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[800px] rounded-full bg-neutral-300/[0.04] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-5xl">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-3.5 py-1 text-xs font-semibold text-neutral-200">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-100" />
              Measurable Business Impact
            </span>
            <h2
              className={`${sora.className} mt-4 text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-neutral-100`}
            >
              What we help you achieve
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-neutral-400">
            We prioritize commercial deliverables: higher operational efficiency, exceptional
            user adoption, and infrastructure that never collapses under load.
          </p>
        </div>

        {/* Outcomes Bento Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {OUTCOMES_DATA.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-8 shadow-sm transition-all duration-300 hover:border-neutral-500 hover:shadow-xl hover:shadow-black/40"
              >
                {/* Top border glowing highlight */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neutral-100 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-100 transition-colors duration-300 group-hover:bg-neutral-100 group-hover:text-neutral-950">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-neutral-800 bg-[#111111] px-3 py-1 font-mono text-xs font-medium text-neutral-400">
                      {item.tag}
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-neutral-100">
                    {item.badge}
                  </p>
                  <h3
                    className={`${sora.className} mt-2 text-2xl font-bold tracking-tight text-neutral-100 group-hover:text-neutral-100 transition-colors`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </div>

                {/* Metric footer */}
                <div className="mt-8 border-t border-neutral-900 pt-6 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold text-neutral-100 tracking-tight">
                      {item.stat}
                    </span>
                    <span className="block text-xs text-neutral-400 mt-0.5">{item.statLabel}</span>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-neutral-100 group-hover:bg-neutral-100 group-hover:text-neutral-950 transition-colors">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}