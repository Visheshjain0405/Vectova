"use client";

import { useState } from "react";
import { sora } from "@/components/home/fonts";
import { motion } from "framer-motion";
import { Mail, Clock, ShieldCheck, ArrowRight, CheckCircle2, Sparkles, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://vectova.onrender.com/api"
).replace(/\/+$/, "");


const SERVICES_OPTIONS = [
  "AI & Automation",
  "Web & Software Development",
  "Mobile Application Development",
  "Cloud Services & DevOps",
  "Multiple Services / Not Sure Yet",
];

export default function ContactCta() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: SERVICES_OPTIONS[0],
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    if (!trimmedName || !trimmedEmail) {
      setErrorMessage("Please enter your name and work email.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service: formState.service,
          message: formState.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrorMessage(
          data.error || "Unable to send your inquiry right now. Please try again."
        );
        return;
      }

      setFormSubmitted(true);
      setFormState({
        name: "",
        email: "",
        service: SERVICES_OPTIONS[0],
        message: "",
      });
    } catch {
      setErrorMessage(
        `Could not reach the server. Please try again or email ${SITE_CONFIG.contact.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-neutral-800 bg-[#111111]/60 py-24 text-neutral-100 sm:py-32"
    >
      {/* Background ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/3 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-300/[0.05] blur-[150px]" />
        <div className="absolute top-1/2 right-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-neutral-500/[0.05] blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl panel-elevated p-6 sm:p-12 lg:p-16 text-white"
        >
          {/* Fine drafting grid fading out from the top */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          />
          {/* Subtle top hairline */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

          <div className="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Eyebrow + Headline + Description + Contacts */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5 text-neutral-300" />
                Your Next Move Starts Here
              </span>

              <h2
                className={`${sora.className} mt-6 text-[clamp(2.5rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white`}
              >
                Have an Idea?
                <br />
                <span className="text-neutral-400">
                  Let&apos;s Make It Happen.
                </span>
              </h2>

              <p className="mt-5 text-[17px] leading-relaxed text-neutral-400">
                Tell us what you&apos;re building, what you want to automate, or what you need to scale.
              </p>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3.5 text-sm text-neutral-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-500">Direct Inquiries</span>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-semibold text-white hover:text-neutral-300 transition-colors"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-neutral-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-500">Response SLA</span>
                    <span className="font-semibold text-white">
                      Within 24 business hours
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-neutral-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-500">Confidentiality</span>
                    <span className="font-semibold text-white">
                      Standard NDA provided upon request
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Consultation Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-black/50 p-5 sm:p-9 text-neutral-100 shadow-2xl backdrop-blur-sm">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900 text-neutral-100">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className={`${sora.className} mt-6 text-2xl font-bold text-neutral-100`}>
                      Inquiry Received!
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
                      Thank you for reaching out. Your project details have been delivered to our team and we will respond within 24 business hours. You can also reach us directly at{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="font-semibold text-neutral-100 underline"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="mt-8 inline-flex rounded-full border border-neutral-700 px-6 py-2.5 text-xs font-semibold text-neutral-300 hover:bg-[#111111] transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block text-xs font-semibold text-neutral-300"
                        >
                          Your Name or Company *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="e.g. Rahul Sharma or Acme Corp"
                          className="mt-2 w-full rounded-xl border border-neutral-800 bg-[#111111] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-500 transition-colors focus:border-neutral-100 focus:bg-neutral-950 focus:outline-none focus:ring-1 focus:ring-neutral-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="client-email"
                          className="block text-xs font-semibold text-neutral-300"
                        >
                          Work Email *
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="rahul@company.com"
                          className="mt-2 w-full rounded-xl border border-neutral-800 bg-[#111111] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-500 transition-colors focus:border-neutral-100 focus:bg-neutral-950 focus:outline-none focus:ring-1 focus:ring-neutral-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-2">
                        Service Category
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {SERVICES_OPTIONS.map((srv) => (
                          <button
                            type="button"
                            key={srv}
                            onClick={() => setFormState({ ...formState, service: srv })}
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                              formState.service === srv
                                ? "bg-neutral-100 text-neutral-950 font-semibold shadow-md shadow-black/40"
                                : "border border-neutral-800 bg-[#111111] text-neutral-400 hover:border-neutral-700 hover:text-neutral-100"
                            }`}
                          >
                            {srv}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="client-message"
                        className="block text-xs font-semibold text-neutral-300"
                      >
                        Project Overview or Goals
                      </label>
                      <textarea
                        id="client-message"
                        rows={3}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        placeholder="Tell us what you want to build, automate, or improve..."
                        className="mt-2 w-full rounded-xl border border-neutral-800 bg-[#111111] px-4 py-3 text-sm text-neutral-100 placeholder-neutral-500 transition-colors focus:border-neutral-100 focus:bg-neutral-950 focus:outline-none focus:ring-1 focus:ring-neutral-100"
                      />
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-neutral-700 bg-neutral-900/80 px-4 py-3 text-xs text-neutral-200"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-neutral-300" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-neutral-100 px-6 py-4 text-center text-sm font-bold text-neutral-950 shadow-xl shadow-black/40 transition-all duration-300 hover:bg-neutral-200 hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <span>{isSubmitting ? "Sending Inquiry..." : "Discuss Your Project"}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
