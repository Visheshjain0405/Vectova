import Link from "next/link";
import { sora } from "@/components/home/fonts";
import { Bot, Code2, Smartphone, CloudCog, ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import JsonLd from "@/components/JsonLd";
import { BASE_OPEN_GRAPH, breadcrumbJsonLd, graph, serviceJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Explore Vectova's services: AI agents & workflow automation, website & web app development, iOS & Android apps, and cloud & DevOps.";

export const metadata = {
  title: "Services — AI, Web, Mobile & Cloud Development",
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  // Share images come from opengraph-image.png / twitter-image.png in this folder.
  openGraph: {
    ...BASE_OPEN_GRAPH,
    url: "/services",
    title: `Services — AI, Web, Mobile & Cloud Development | ${SITE_CONFIG.name}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `Services — AI, Web, Mobile & Cloud Development | ${SITE_CONFIG.name}`,
    description: DESCRIPTION,
  },
};

const ICONS_MAP = {
  "ai-automation": Bot,
  "web-software": Code2,
  "mobile-apps": Smartphone,
  "cloud-devops": CloudCog,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-neutral-950 py-16 text-neutral-100 sm:py-24">
      <JsonLd
        data={graph(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          ...SITE_CONFIG.services.map(serviceJsonLd),
        )}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neutral-200">
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-100" />
            Complete Capabilities
          </span>
          <h1 className={`${sora.className} mt-4 text-3xl font-bold tracking-tight text-neutral-100 sm:text-5xl`}>
            AI, Software &amp; Cloud Services
          </h1>
          <p className="mt-4 text-base text-neutral-400 sm:text-lg">
            From AI automation to web, mobile, and cloud, we bring together the engineering businesses need to build, launch, and scale.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SITE_CONFIG.services.map((service) => {
            const Icon = ICONS_MAP[service.id] || Code2;
            return (
              <div
                id={service.id}
                key={service.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950 p-7 shadow-sm transition-all duration-300 hover:border-neutral-500 hover:shadow-xl hover:shadow-black/40 scroll-mt-28"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-100 group-hover:bg-neutral-100 group-hover:text-neutral-950 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-100">
                    {service.category}
                  </span>
                  <h2 className={`${sora.className} mt-2 text-xl font-bold text-neutral-100 group-hover:text-neutral-100 transition-colors`}>
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-neutral-800 bg-[#111111] px-2.5 py-1 text-[11px] font-medium text-neutral-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-neutral-900 pt-4">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-100 hover:text-neutral-200"
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-neutral-300 hover:bg-[#111111] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
