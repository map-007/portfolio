import { PageShell } from "../components/page-shell";
import { projects } from "../portfolio-data";

export default function ProjectsPage() {
  return (
    <PageShell>
      <section className="rounded-4xl border border-white/60 bg-white/40 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-white/40 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:ring-white/10 dark:shadow-[0_24px_80px_rgba(2,6,23,0.45)]">
        <p className="text-xs font-semibold tracking-[0.3em] text-slate-500 dark:text-slate-400">
          PROJECTS
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">
          Selected work
        </h1>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-3xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 dark:text-slate-400">
                {project.tag}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
