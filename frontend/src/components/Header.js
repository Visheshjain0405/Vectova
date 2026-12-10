"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Bot, Code2, Smartphone, CloudCog } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

const SERVICE_ICONS = {
  "ai-automation": Bot,
  "web-software": Code2,
  "mobile-apps": Smartphone,
  "cloud-devops": CloudCog,
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-neutral-950/90 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-300 text-neutral-950 font-bold text-lg shadow-md shadow-black/40 transition-transform duration-300 group-hover:scale-105">
            <span>V</span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-neutral-100 ring-2 ring-neutral-950" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-neutral-100 leading-tight">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-[10px] uppercase font-semibold tracking-widest text-neutral-400 sm:inline">
              AI &bull; Software &bull; Cloud
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          <Link
            href="/"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Home
          </Link>

          <Link
            href="/#about"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              aria-expanded={servicesDropdownOpen}
              className="inline-flex items-center gap-1 text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100 py-2 focus:outline-none"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? "rotate-180 text-neutral-100" : "text-neutral-500"
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {servicesDropdownOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 w-[540px] pt-2">
                <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4 shadow-2xl shadow-black/40 grid grid-cols-2 gap-2">
                  {SITE_CONFIG.services.map((service) => {
                    const Icon = SERVICE_ICONS[service.id] || Code2;
                    return (
                      <Link
                        key={service.id}
                        href={service.href}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#111111]"
                      >
                        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-100 group-hover/item:bg-neutral-100 group-hover/item:text-neutral-950 transition-colors">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-neutral-100 group-hover/item:text-neutral-100 transition-colors">
                            {service.title}
                          </p>
                          <p className="truncate text-[11px] text-neutral-400">
                            {service.category}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="col-span-2 mt-2 pt-2 border-t border-neutral-900 flex items-center justify-between px-2 text-xs">
                    <span className="text-neutral-400">Need end-to-end multi-disciplinary support?</span>
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="font-semibold text-neutral-100 hover:underline"
                    >
                      View All Services &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#solutions"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Solutions
          </Link>

          <Link
            href="/#process"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Process
          </Link>

          <Link
            href="/#faq"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            FAQ
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-neutral-100 px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-lg shadow-black/40 transition-all duration-200 hover:bg-neutral-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-100"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100 md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-100"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[85vh] overflow-y-auto border-b border-neutral-800 bg-neutral-950 px-5 pt-4 pb-6 sm:px-8 md:hidden shadow-xl">
          <nav className="flex flex-col space-y-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              Home
            </Link>

            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              About
            </Link>

            {/* Mobile Services List */}
            <div className="px-3 py-2">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Services
              </p>
              <div className="mt-2 space-y-1 pl-2 border-l-2 border-neutral-800">
                {SITE_CONFIG.services.map((service) => (
                  <Link
                    key={service.id}
                    href={service.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-sm font-medium text-neutral-400 hover:text-neutral-100"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              Solutions
            </Link>

            <Link
              href="/#process"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              Process
            </Link>

            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              FAQ
            </Link>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
            >
              Contact
            </Link>

            <div className="pt-3">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-neutral-100 px-4 py-3 text-center text-sm font-semibold text-neutral-950 shadow-lg shadow-black/40 hover:bg-neutral-200"
              >
                Start a Project
              </Link>
            </div>
          </nav>
        </div>
      )}
      {/* Scroll progress hairline */}
      <ScrollProgress />
    </header>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-white/20 via-white to-white/20"
    />
  );
}
