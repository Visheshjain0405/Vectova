"use client";

import Link from "next/link";
import { useState } from "react";

const EMERALD = "#0A0A0A";
const SKY = "#525252";

const DISCIPLINES = [
  {
    key: "ai",
    label: "AI & automation",
    color: EMERALD,
    desc: "Automate repetitive workflows and add AI features that save your team real hours.",
  },
  {
    key: "web",
    label: "Web & software",
    color: SKY,
    desc: "Modern websites, web apps and internal tools, built to production standards.",
  },
  {
    key: "mobile",
    label: "Mobile apps",
    color: EMERALD,
    desc: "iOS and Android apps, from first release to ongoing updates.",
  },
  {
    key: "cloud",
    label: "Cloud solutions",
    color: SKY,
    desc: "Hosting, infrastructure and deployment that stay fast and reliable as you grow.",
  },
  {
    key: "design",
    label: "Brand & design",
    color: EMERALD,
    desc: "Brand identities and interfaces that make your business easy to recognise and trust.",
  },
  {
    key: "marketing",
    label: "Marketing & SEO",
    color: SKY,
    desc: "Search, content and campaigns that improve how people find you online.",
  },
];

// Geometry in SVG viewBox units (720 × 300): a wide band
const VIEW_W = 720;
const VIEW_H = 300;
const LABEL_EDGE = 200; // right edge of the label column
const START_X = 214; // where each strand begins
const JOIN = { x: 480, y: 150 }; // where the strands meet
const TIP = { x: 700, y: 40 }; // end of the combined vector
const rowY = (i) => 30 + i * 48;

const DEFAULT_CAPTION =
  "Six disciplines in one team, all pointed at the same result: your growth.";

export default function DisciplineVector() {
  const [active, setActive] = useState(null);

  return (
    <figure className="relative w-full max-w-3xl mx-auto" onMouseLeave={() => setActive(null)}>
      <style>{`
        @keyframes vx-draw { to { stroke-dashoffset: 0; } }
        @keyframes vx-in { to { opacity: 1; } }
        .vx-line { stroke-dasharray: 1 1; stroke-dashoffset: 1; animation: vx-draw 1s cubic-bezier(.65,0,.35,1) forwards; }
        .vx-fade { opacity: 0; animation: vx-in .6s ease-out forwards; }
        .vx-strand { transition: stroke-width .25s ease; }
        @media (prefers-reduced-motion: reduce) {
          .vx-line { animation: none; stroke-dashoffset: 0; }
          .vx-fade { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="relative w-full" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A0A0A]/20 blur-3xl"
          style={{ left: `${(JOIN.x / VIEW_W) * 100}%`, top: `${(JOIN.y / VIEW_H) * 100}%` }}
        />

        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="vx-vector-gradient"
              gradientUnits="userSpaceOnUse"
              x1={JOIN.x}
              y1={JOIN.y}
              x2={TIP.x}
              y2={TIP.y}
            >
              <stop offset="0" stopColor={EMERALD} />
              <stop offset="1" stopColor={SKY} />
            </linearGradient>
          </defs>

          {DISCIPLINES.map((d, i) => {
            const y = rowY(i);
            const isActive = active === i;
            const dimmed = active !== null && !isActive;
            const path = `M${START_X} ${y} C 340 ${y}, 380 ${JOIN.y}, ${JOIN.x} ${JOIN.y}`;

            return (
              <g
                key={d.key}
                style={{
                  opacity: dimmed ? 0.15 : isActive ? 1 : 0.85,
                  transition: "opacity .25s ease",
                }}
              >
                <circle
                  className="vx-fade"
                  style={{ animationDelay: `${80 + i * 90}ms` }}
                  cx={START_X}
                  cy={y}
                  r={3}
                  fill={d.color}
                />
                <path
                  d={path}
                  pathLength={1}
                  fill="none"
                  stroke={d.color}
                  strokeLinecap="round"
                  className="vx-line vx-strand"
                  style={{
                    animationDelay: `${120 + i * 90}ms`,
                    strokeWidth: isActive ? 2.75 : 1.5,
                  }}
                />
                <path
                  d={path}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={16}
                  pointerEvents="stroke"
                  onMouseEnter={() => setActive(i)}
                />
              </g>
            );
          })}

          <path
            d={`M${JOIN.x} ${JOIN.y} L${TIP.x} ${TIP.y}`}
            pathLength={1}
            fill="none"
            stroke="url(#vx-vector-gradient)"
            strokeWidth={3.5}
            strokeLinecap="round"
            className="vx-line"
            style={{ animationDelay: "800ms", animationDuration: "700ms" }}
          />
          <polyline
            points={`690.7,53 ${TIP.x},${TIP.y} 684,39.6`}
            fill="none"
            stroke={SKY}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="vx-fade"
            style={{ animationDelay: "1400ms" }}
          />

          <g className="vx-fade" style={{ animationDelay: "700ms" }}>
            <circle cx={JOIN.x} cy={JOIN.y} r={12} fill="#FFFFFF" stroke={EMERALD} strokeOpacity={0.5} />
            <circle cx={JOIN.x} cy={JOIN.y} r={5} fill="#171717" />
          </g>
        </svg>

        {DISCIPLINES.map((d, i) => {
          const isActive = active === i;
          const dimmed = active !== null && !isActive;
          return (
            <Link
              key={d.key}
              href="/services"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="vx-fade absolute left-0 -translate-y-1/2 rounded-sm text-right text-[11px] font-medium leading-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] sm:text-sm"
              style={{
                top: `${(rowY(i) / VIEW_H) * 100}%`,
                width: `${(LABEL_EDGE / VIEW_W) * 100}%`,
                animationDelay: `${80 + i * 90}ms`,
                color: isActive ? "#171717" : dimmed ? "#A3A3A3" : "#3A3A3A",
              }}
            >
              {d.label}
            </Link>
          );
        })}
      </div>

      <figcaption
        aria-live="polite"
        className="mt-4 min-h-[2.5rem] max-w-md text-sm leading-relaxed text-neutral-500 sm:ml-[29.7%]"
      >
        {active === null ? DEFAULT_CAPTION : DISCIPLINES[active].desc}
      </figcaption>
    </figure>
  );
}
