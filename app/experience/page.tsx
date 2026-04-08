import { IconType } from "react-icons";
import {
  SiCss,
  SiFramer,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FiGrid, FiLayout, FiPenTool, FiUsers } from "react-icons/fi";

import { PageShell } from "../components/page-shell";
import { experiences } from "../portfolio-data";

const stackIcons: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  Tailwind: SiTailwindcss,
  "Framer Motion": SiFramer,
  TypeScript: SiTypescript,
  "Design Systems": FiGrid,
  CSS: SiCss,
  Accessibility: FiUsers,
  Branding: FiPenTool,
  "Responsive Design": FiLayout,
  Frontend: SiReact,
  "Client Work": FiUsers,
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <section className="rounded-[36px] border border-white/60 bg-white/40 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:ring-white/10 dark:shadow-[0_24px_80px_rgba(2,6,23,0.45)] sm:p-8">
        <div className="grid gap-8 border-b border-white/60 pb-8 dark:border-white/10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-slate-500 dark:text-slate-400">
              EXPERIENCE
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Building interfaces with clarity, polish, and strong visual
              intent.
            </h1>
          </div>

          <div className="space-y-4 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
            <p>
              My experience sits at the intersection of design and frontend
              development. I enjoy turning rough concepts into responsive,
              expressive interfaces that feel considered from first glance to
              final interaction.
            </p>
            <p>
              Across studio work, product teams, and freelance projects, the
              goal has stayed the same: make the experience feel clean,
              confident, and easy to use.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {experiences.map((experience, index) => (
            <article
              key={`${experience.period}-${experience.role}`}
              className="grid gap-5 lg:grid-cols-[220px_1fr]"
            >
              <div className="relative">
                <div className="sticky top-32 rounded-[26px] border border-white/70 bg-white/55 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                  <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    PERIOD
                  </p>
                  <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                    {experience.period}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {experience.location}
                  </p>
                </div>
                {index !== experiences.length - 1 ? (
                  <div className="absolute bottom-[-2.2rem] left-1/2 hidden h-8 w-px -translate-x-1/2 bg-white/70 dark:bg-white/10 lg:block" />
                ) : null}
              </div>

              <div className="rounded-[30px] border border-white/70 bg-white/55 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_rgba(2,6,23,0.28)]">
                <div className="flex flex-col gap-4 border-b border-white/60 pb-5 dark:border-white/10 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                      {experience.role}
                    </h2>
                    <p className="mt-2 text-sm font-medium uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                      {experience.company}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                    {(() => {
                      const PrimaryIcon = stackIcons[experience.stack[0]];

                      return PrimaryIcon ? (
                        <PrimaryIcon className="text-sm" />
                      ) : null;
                    })()}
                    {experience.stack[0]}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
                  {experience.summary}
                </p>

                <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_220px]">
                  <ul className="space-y-3">
                    {experience.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300"
                      >
                        <span className="mt-2 h-2 w-2 rounded-full bg-slate-900 dark:bg-white" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-3xl border border-white/70 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                    <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 dark:text-slate-400">
                      STACK
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.stack.map((item) => {
                        const StackIcon = stackIcons[item];

                        return (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                          >
                            {StackIcon ? (
                              <StackIcon className="text-sm" />
                            ) : null}
                            {item}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
