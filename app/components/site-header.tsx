"use client";

import Link from "next/link";
import { useState } from "react";
import * as motion from "motion/react-client";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { FaReact } from "react-icons/fa";

import { HeaderNav } from "./header-nav";
import { useTheme } from "./theme-provider";

const navigationLinks = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type SiteHeaderProps = {
  brand?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function SiteHeader({
  brand = "M.A.P",
  ctaLabel = "Hire Me",
  ctaHref = "/contact",
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-5 z-30">
      <motion.div
        initial={{ opacity: 0, y: -24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto w-[calc(100%-2rem)] max-w-6xl rounded-[28px] border border-white/60 bg-white/45 px-4 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.12)] ring-1 ring-white/35 backdrop-blur-xl transition-colors duration-200 dark:border-white/10 dark:bg-slate-950/45 dark:ring-white/10 dark:shadow-[0_18px_60px_rgba(2,6,23,0.5)] sm:w-[calc(100%-3rem)] sm:px-5 lg:w-[calc(100%-4rem)]"
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full border border-transparent bg-white/0 px-4 py-2 text-sm font-semibold tracking-[0.28em] text-slate-900 backdrop-blur-md transition duration-200 hover:border-white/65 hover:bg-white/45 hover:shadow-[0_12px_30px_rgba(148,163,184,0.18)] dark:text-white dark:hover:border-white/15 dark:hover:bg-white/10 dark:hover:shadow-[0_12px_30px_rgba(15,23,42,0.35)]"
          >
            <FaReact className="text-base text-cyan-500 dark:text-cyan-300" />
            {brand}
          </Link>

          <HeaderNav links={navigationLinks} />

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-950 px-4 py-2 text-sm font-medium text-white shadow-sm backdrop-blur-md transition duration-200 hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              {theme === "light" ? (
                <FiMoon className="text-base" />
              ) : (
                <FiSun className="text-base" />
              )}
            </button>

            <Link
              href={ctaHref}
              className="rounded-full border border-white/70 bg-white/55 px-4 py-2 text-sm font-medium text-slate-900 shadow-sm backdrop-blur-md transition duration-200 hover:border-white/90 hover:bg-white/75 hover:shadow-[0_14px_30px_rgba(148,163,184,0.24)] dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 dark:hover:shadow-[0_14px_30px_rgba(15,23,42,0.35)]"
            >
              {ctaLabel}
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center justify-center rounded-full border border-slate-200/80 bg-slate-950 p-2.5 text-white shadow-sm backdrop-blur-md transition duration-200 hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              {theme === "light" ? (
                <FiMoon className="text-base" />
              ) : (
                <FiSun className="text-base" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle menu"
              className="flex items-center justify-center rounded-full border border-white/70 bg-white/50 p-2.5 text-slate-900 shadow-sm backdrop-blur-md transition duration-200 hover:bg-white/75 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              {isMobileMenuOpen ? (
                <FiX className="text-base" />
              ) : (
                <FiMenu className="text-base" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="mt-4 space-y-3 rounded-[24px] border border-white/60 bg-white/40 p-3 backdrop-blur-xl transition-colors duration-200 dark:border-white/10 dark:bg-slate-950/35 md:hidden">
            <nav className="flex flex-col gap-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-2xl border border-transparent bg-white/30 px-4 py-3 text-sm font-medium text-slate-800 transition duration-200 hover:border-white/70 hover:bg-white/60 dark:bg-white/5 dark:text-slate-100 dark:hover:border-white/15 dark:hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href={ctaHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-2xl border border-white/70 bg-white/55 px-4 py-3 text-center text-sm font-medium text-slate-900 shadow-sm backdrop-blur-md transition duration-200 hover:bg-white/75 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              {ctaLabel}
            </Link>
          </div>
        ) : null}
      </motion.div>
    </header>
  );
}
