import { PageShell } from "../components/page-shell";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex rounded-full border border-white/60 bg-white/50 px-4 py-2 text-sm text-slate-700 shadow-lg shadow-slate-200/40 backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:shadow-slate-950/30">
            About Me
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              I build thoughtful digital experiences that feel modern, clear,
              and memorable.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              I enjoy designing interfaces that balance strong visual direction
              with solid frontend structure. My work centers on responsive
              layouts, reusable components, and smooth interaction details.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[30px] border border-white/60 bg-white/45 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:ring-white/10 dark:shadow-[0_24px_80px_rgba(2,6,23,0.45)] sm:col-span-2">
            <p className="text-xs font-semibold tracking-[0.3em] text-slate-500 dark:text-slate-400">
              APPROACH
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              I care about turning ideas into interfaces that are both visually
              sharp and easy to maintain. I like working where design and
              development meet.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/60 bg-white/45 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              3+ years
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Experience building interfaces and product pages.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/60 bg-white/45 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              React + Next.js
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Focused on responsive UI, glass styling, and animation.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
