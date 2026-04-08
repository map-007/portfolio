import Link from "next/link";
import { FaReact, FaGithub, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: FaGithub },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn },
];

export function SiteFooter() {
  return (
    <footer className="rounded-[32px] border border-white/60 bg-white/40 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:ring-white/10 dark:shadow-[0_24px_80px_rgba(2,6,23,0.45)]">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/60 text-cyan-500 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-cyan-300">
              <FaReact className="text-lg" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-slate-900 dark:text-white">
                M.A.P
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Frontend developer crafting modern portfolio experiences.
              </p>
            </div>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            Built with a glass-inspired UI system, responsive layouts, and a
            focus on clear presentation for experience, projects, and contact.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Explore
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/55 text-slate-700 transition hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15 dark:hover:text-white"
                  >
                    <Icon className="text-base" />
                  </a>
                );
              })}
            </div>
            <a
              href="mailto:hello@mapportfolio.dev"
              className="mt-4 block text-sm text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              hello@mapportfolio.dev
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-white/60 pt-5 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>2026 M.A.P Portfolio. All rights reserved.</p>
        <p>Designed for clarity, responsiveness, and modern presentation.</p>
      </div>
    </footer>
  );
}
