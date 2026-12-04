import { cache } from "react";
import { wordpressApi } from "@/lib/wordpress/client";
import { mapChrome, mapPage } from "@/lib/wordpress/mappers/page";
import type { Chrome, PageModel } from "@/types/content";

/** "home", "about-us", "/casestudies/x/" -> "/", "/about-us", "/casestudies/x" */
export function toPagePath(slugOrPath: string): string {
  const trimmed = slugOrPath.replace(/^\/+|\/+$/g, "");
  return trimmed === "" || trimmed === "home" ? "/" : `/${trimmed}`;
}

export const getChrome = cache(async (): Promise<Chrome> => {
  const raw = await wordpressApi<unknown>({ rsw_api: "chrome" }, ["wp:chrome"]);
  if (!raw) {
    throw new Error("WordPress did not return site chrome");
  }
  return mapChrome(raw);
});

export const getPage = cache(async (slugOrPath: string): Promise<PageModel | null> => {
  const path = toPagePath(slugOrPath);
  const raw = await wordpressApi<unknown>({ rsw_api: "page", path }, [`wp:page:${path}`]);
  return raw ? mapPage(raw) : null;
});

export async function getPagePaths(): Promise<string[]> {
  const paths = await wordpressApi<string[]>({ rsw_api: "paths" }, ["wp:paths"]);
  return Array.isArray(paths) ? paths : [];
}

export function getHomePage() {
  return getPage("/");
}
