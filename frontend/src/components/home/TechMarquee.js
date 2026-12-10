"use client";

const TECH_ITEMS = [
  { name: "Next.js", category: "Full-Stack" },
  { name: "Python", category: "AI & Backend" },
  { name: "OpenAI & LLMs", category: "Intelligence" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Type-Safe" },
  { name: "AWS Cloud", category: "Infrastructure" },
  { name: "Tailwind CSS", category: "Design" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "FastAPI", category: "Microservices" },
  { name: "LangChain", category: "Agents" },
  { name: "GCP Cloud", category: "Infrastructure" },
];

export default function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-neutral-800 bg-[#111111]/80 py-6 select-none pin:rounded-t-[32px] pin:border-t-0">
      {/* Left/Right Vignettes for seamless blend */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#111111] to-transparent sm:w-36" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#111111] to-transparent sm:w-36" />

      <div className="mx-auto flex max-w-7xl items-center px-5 sm:px-8 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
          Technologies &amp; Frameworks We Build With
        </span>
      </div>

      <div className="flex w-max space-x-6 animate-marquee hover:[animation-play-state:paused]">
        {[...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 rounded-full border border-neutral-800 bg-neutral-950 px-4 py-1.5 shadow-sm transition-colors hover:border-neutral-500 hover:text-neutral-100"
          >
            <span className="h-2 w-2 rounded-full bg-neutral-100" />
            <span className="text-sm font-semibold text-neutral-200">{item.name}</span>
            <span className="text-[11px] text-neutral-400 font-mono">({item.category})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
