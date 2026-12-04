import type { ReactNode } from "react";
import Link from "@/components/ui/NavLink";
import { siteHref } from "@/lib/site";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const variants = {
  primary: "bg-brand text-white border-brand",
  secondary: "bg-transparent text-brand border-brand hover:bg-brand hover:text-white",
  white: "bg-white text-ink border-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={siteHref(href)}
      className={`group inline-flex w-fit items-center gap-2.5 rounded-pill border px-6 py-2 text-[clamp(16px,1.25vw,20px)] transition duration-300 hover:shadow-button ${variants[variant]} ${className}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}
