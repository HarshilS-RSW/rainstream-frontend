"use client";

import Link, { type LinkProps } from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { setPendingNavigation } from "@/lib/navigation/pending";

type NavLinkProps = LinkProps & Omit<ComponentPropsWithoutRef<"a">, keyof LinkProps>;

/** next/link that reports client-side navigations, so SiteChrome can show the target page's skeleton. */
export default function NavLink({ onNavigate, ...props }: NavLinkProps) {
  return (
    <Link
      {...props}
      onNavigate={(event) => {
        onNavigate?.(event);
        const href = typeof props.href === "string" ? props.href : props.href.pathname;
        if (!href) return;
        const target = new URL(href, window.location.href);
        if (target.pathname !== window.location.pathname) setPendingNavigation(target.pathname);
      }}
    />
  );
}
