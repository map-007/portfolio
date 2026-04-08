import { ReactNode } from "react";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),_rgba(225,236,255,0.84)_34%,_rgba(244,248,255,1)_72%)] text-slate-950 transition-colors duration-200 dark:bg-[radial-gradient(circle_at_top,_rgba(30,41,59,0.9),_rgba(8,15,30,0.96)_38%,_rgba(3,7,18,1)_72%)] dark:text-slate-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8rem] top-[-5rem] h-72 w-72 rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-500/18" />
        <div className="absolute right-[-6rem] top-20 h-80 w-80 rounded-full bg-fuchsia-200/45 blur-3xl dark:bg-fuchsia-500/12" />
        <div className="absolute bottom-[-8rem] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-100/75 blur-3xl dark:bg-sky-400/8" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-12 pt-26 sm:px-6 sm:pt-30 lg:px-8">
        <SiteHeader />
        <main className="flex flex-1 flex-col gap-10 pb-16 pt-8 sm:gap-12 sm:pb-24 sm:pt-10">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
