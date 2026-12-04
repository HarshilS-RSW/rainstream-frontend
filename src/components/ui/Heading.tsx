import type { ReactNode } from "react";

const tags = {
  h1: "text-[36px] leading-[1.3] md:text-[44px] nav:text-[58px]",
  h2: "text-[32px] leading-[1.1] md:text-[44px]",
  h3: "text-[28px] leading-[1.3] md:text-[36px]",
};

export function Heading({
  as = "h2",
  children,
  className = "",
  tone = "default",
}: {
  as?: keyof typeof tags;
  children: ReactNode;
  className?: string;
  tone?: "default" | "inverse";
}) {
  const Tag = as;
  const color = tone === "inverse" ? "text-white" : "text-ink";
  return <Tag className={`font-semibold ${color} ${tags[as]} ${className}`}>{children}</Tag>;
}
