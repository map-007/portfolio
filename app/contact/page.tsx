import { PageShell } from "../components/page-shell";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="rounded-4xl border border-white/60 bg-white/40 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:ring-white/10 dark:shadow-[0_24px_80px_rgba(2,6,23,0.45)]">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-slate-500 dark:text-slate-400">
              CONTACT
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">
              Let&apos;s build something strong together
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              If you&apos;re looking for help with a portfolio, landing page, UI
              system, or frontend implementation, I&apos;d love to hear about the
              project.
            </p>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <a
                  href="mailto:hello@mapportfolio.dev"
                  className="mt-1 block text-base font-semibold text-slate-900 transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
                >
                  hello@mapportfolio.dev
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="mt-1 text-base text-slate-700 dark:text-slate-200">
                  Bangkok, Thailand
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Availability
                </p>
                <p className="mt-1 text-base text-slate-700 dark:text-slate-200">
                  Open to freelance and full-time opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
