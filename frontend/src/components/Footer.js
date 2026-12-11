import Link from "next/link";
import { SITE_CONFIG } from "@/constants/site";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-neutral-800 bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-300 text-neutral-950 font-bold text-sm shadow-md shadow-black/40">
                <span>V</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-neutral-100">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400 max-w-sm">
              Engineering AI agents, workflow automation, custom software, mobile apps, and cloud systems for ambitious teams.
            </p>
            <p className="mt-2 text-xs font-semibold text-neutral-100">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-neutral-400">
              <span className="inline-block h-2 w-2 rounded-full bg-neutral-100" />
              {SITE_CONFIG.contact.address}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-100">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-neutral-100 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-neutral-100 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-neutral-100 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-neutral-100 transition-colors">
                  Business Solutions
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-neutral-100 transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-neutral-100 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-neutral-100 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-100">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="hover:text-neutral-100 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-100">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-xs font-medium text-neutral-500">Direct Inquiries</span>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-neutral-100 hover:text-neutral-100 transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium text-neutral-500">General Support</span>
                <a
                  href={`mailto:${SITE_CONFIG.contact.supportEmail}`}
                  className="font-medium hover:text-neutral-100 transition-colors"
                >
                  {SITE_CONFIG.contact.supportEmail}
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/#contact"
                  className="inline-flex items-center text-xs font-semibold text-neutral-100 hover:underline"
                >
                  Start a project discussion &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-neutral-800 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row text-xs text-neutral-400">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. {SITE_CONFIG.tagline} All rights reserved.
          </p>
          <div className="flex gap-6 font-medium">
            <span>Clean Architecture</span>
            <span>&bull;</span>
            <span>Production Grade</span>
            <span>&bull;</span>
            <span>Verified Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
