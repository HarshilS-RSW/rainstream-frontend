import type { ReactNode } from "react";

const surfaces = {
  white: "bg-white",
  gray: "bg-surface",
  dark: "bg-dark text-white",
} as const;

export function Section({
  children,
  surface = "gray",
  id,
  className = "",
}: {
  children: ReactNode;
  surface?: keyof typeof surfaces;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 md:py-20 ${surfaces[surface]} ${className}`}>
      {children}
    </section>
  );
}
