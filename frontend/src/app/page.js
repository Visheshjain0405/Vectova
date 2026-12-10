import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Solutions from "@/components/home/Solutions";
import WhyUs from "@/components/home/WhyUs";
import Expertise from "@/components/home/Expertise";
import Process from "@/components/home/Process";
import Faq from "@/components/home/Faq";
import ContactCta from "@/components/home/ContactCta";
import JsonLd from "@/components/JsonLd";
import { SITE_CONFIG } from "@/constants/site";
import { faqJsonLd, graph } from "@/lib/seo";

export const metadata = {
  title: { absolute: SITE_CONFIG.seoTitle },
  description: SITE_CONFIG.seoDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="flex flex-col bg-neutral-950 text-neutral-100">
      {/* FAQ structured data mirrors the visible FAQ section */}
      <JsonLd data={graph(faqJsonLd())} />

      {/* 1. Hero Section */}
      <Hero />

      {/* Everything after the hero slides up over it like a curtain (pinned layouts only) */}
      <div className="relative z-10 bg-neutral-950 pin:-mt-[calc(100svh-4.5rem)] pin:rounded-t-[32px] pin:shadow-[0_-40px_80px_-20px_rgb(0_0_0/0.9)] pin:ring-1 pin:ring-white/10">
      {/* Technology & Tools Marquee Strip */}
      <TechMarquee />

      {/* 2. About Us Section */}
      <About />

      {/* 3. Our Services Section */}
      <Services />

      {/* 4. Business Solutions Section */}
      <Solutions />

      {/* 5. Why Choose Us Section */}
      <WhyUs />

      {/* 6. Our Expertise Section */}
      <Expertise />

      {/* 7. How We Work (Process) Section */}
      <Process />

      {/* 9. Frequently Asked Questions Section */}
      <Faq />

      {/* 10. Final Call to Action Section */}
      <ContactCta />
      </div>
    </div>
  );
}
