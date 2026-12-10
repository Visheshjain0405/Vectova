"use client";

import { useState } from "react";
import { sora } from "@/components/home/fonts";
import { ChevronDown, HelpCircle, Mail } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/constants/site";


export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden border-t border-neutral-800 bg-neutral-950 py-24 text-neutral-100 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neutral-200">
            <HelpCircle className="h-3.5 w-3.5 text-neutral-100" />
            Common Questions
          </span>

          <h2
            className={`${sora.className} mt-4 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-neutral-100`}
          >
            A Few Things You Might Want to Know.
          </h2>

          <p className="mt-4 text-[16px] leading-relaxed text-neutral-400">
            Clear, honest answers to common questions about our capabilities, engagement structure, and client delivery model.
          </p>
        </div>

        {/* Accessible Accordion */}
        <div className="mt-14 space-y-4">
          {SITE_CONFIG.faq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition-all duration-200 hover:border-neutral-700"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span
                    className={`${sora.className} text-base sm:text-lg font-bold text-neutral-100 pr-4`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border border-neutral-800 bg-[#111111] text-neutral-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-neutral-900 text-neutral-100 border-neutral-700" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm leading-relaxed text-neutral-400 border-t border-neutral-900">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact fallback */}
        <div className="mt-12 text-center">
          <p className="text-sm text-neutral-400">
            Have a question not listed here?{" "}
            <Link
              href="#contact"
              className="font-bold text-neutral-100 hover:underline inline-flex items-center gap-1"
            >
              <span>Speak directly with our team</span>
              <Mail className="h-3.5 w-3.5" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
