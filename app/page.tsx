import Link from "next/link";

import { PageShell } from "./components/page-shell";

const pageLinks = [
  {
    href: "/about",
    label: "About",
    text: "A personal summary, design mindset, and core strengths.",
  },
  {
    href: "/experience",
    label: "Experience",
    text: "A cleaner timeline view for roles and collaboration.",
  },
  {
    href: "/projects",
    label: "Projects",
    text: "A focused space to highlight selected work and outcomes.",
  },
  {
    href: "/contact",
    label: "Contact",
    text: "A direct page for availability, email, and inquiries.",
  },
];

export default function Home() {
  return (
    <PageShell>
      <section className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex rounded-full border border-white/60 bg-white/50 px-4 py-2 text-sm text-slate-700 shadow-lg shadow-slate-200/40 backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:shadow-slate-950/30">
            Frontend developer with a focus on motion and clean UI
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              A multi-page portfolio with space for your story, work, and next
              opportunity.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Explore separate pages for your background, experience, projects,
              and contact details. This structure makes your portfolio easier
              to navigate and easier to grow.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-slate-200/80 bg-white/65 px-6 py-3 text-center text-sm font-medium text-slate-900 backdrop-blur-md transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pageLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-3xl border border-white/60 bg-white/45 p-5 backdrop-blur-xl transition duration-200 hover:border-white/80 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/15 dark:hover:bg-white/10"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {item.text}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
