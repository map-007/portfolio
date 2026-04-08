import Link from "next/link";
import { usePathname } from "next/navigation";

type HeaderNavProps = {
  links: Array<{
    href: string;
    label: string;
  }>;
};

export function HeaderNav({ links }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-3 text-sm text-slate-700 md:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-md transition duration-200 ${
            pathname === link.href
              ? "border-white/75 bg-white/60 text-slate-950 shadow-[0_12px_30px_rgba(148,163,184,0.22)] dark:border-white/15 dark:bg-white/12 dark:text-white dark:shadow-[0_12px_30px_rgba(15,23,42,0.35)]"
              : "border-transparent bg-white/0 text-slate-700 shadow-[0_8px_30px_rgba(148,163,184,0)] hover:border-white/65 hover:bg-white/45 hover:text-slate-950 hover:shadow-[0_12px_30px_rgba(148,163,184,0.22)] dark:text-slate-200 dark:hover:border-white/15 dark:hover:bg-white/10 dark:hover:text-white dark:hover:shadow-[0_12px_30px_rgba(15,23,42,0.35)]"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
