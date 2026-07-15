import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "Lihat Semua",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  /** "light" for ice-white/white sections, "dark" for electric-blue/ink-black sections. */
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <div
      className={`flex items-end justify-between gap-4 border-b pb-5 ${
        isDark ? "border-pure-white/25" : "border-ink-black/15"
      }`}
    >
      <div>
        <p className={`label-tag text-xs ${isDark ? "text-pure-white/70" : "text-muted"}`}>{eyebrow}</p>
        <h2
          className={`font-heading mt-2 text-[28px] font-semibold leading-[1.05] tracking-tight md:text-[36px] ${
            isDark ? "text-pure-white" : "text-ink-black"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-2 max-w-xl text-sm leading-relaxed ${isDark ? "text-pure-white/75" : "text-muted"}`}>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          data-active="true"
          className={`underline-hover hidden shrink-0 items-center gap-1.5 text-sm font-medium sm:flex ${
            isDark ? "text-pure-white" : "text-ink-black"
          }`}
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
