import { unstable_noStore as noStore } from "next/cache";

export const wordpressUrl = (process.env.WORDPRESS_URL ?? "http://localhost/rsw-web").replace(/\/$/, "");

/** WordPress pushes changes through /api/revalidate; this is only a safety net. */
export const wordpressRevalidate = 86400;

export const wordpressTag = "wp";

const TRANSIENT = new Set([429, 502, 503, 504]);
const MAX_ATTEMPTS = 4;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * One GET to the rsw-headless plugin (`/?rsw_api=...`). Returns null on 404.
 * Retries transient upstream errors; soft-fails `page` fetches after retries so a
 * flaky WordPress 503 cannot kill `next build` / Vercel deploys.
 */
export async function wordpressApi<T>(params: Record<string, string>, tags: string[] = []): Promise<T | null> {
  let lastStatus = 0;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const response = await fetch(`${wordpressUrl}/?${new URLSearchParams(params)}`, {
      next: { revalidate: wordpressRevalidate, tags: [wordpressTag, ...tags] },
    });
    lastStatus = response.status;

    if (response.status === 404) {
      return null;
    }

    if (response.ok) {
      if (!response.headers.get("content-type")?.includes("json")) {
        throw new Error(`${wordpressUrl} returned HTML for rsw_api=${params.rsw_api}; is the rsw-headless plugin active there?`);
      }
      return (await response.json()) as T;
    }

    if (TRANSIENT.has(response.status) && attempt < MAX_ATTEMPTS - 1) {
      await sleep(400 * 2 ** attempt);
      continue;
    }
    break;
  }

  const label = params.path ? `${params.rsw_api} ${params.path}` : params.rsw_api;

  // Page data: opt out of static generation and return null so build continues;
  // request-time render can succeed once WordPress recovers.
  if (params.rsw_api === "page" && lastStatus >= 500) {
    console.warn(`WordPress request failed (${lastStatus}) for ${label}; skipping static snapshot`);
    noStore();
    return null;
  }

  throw new Error(`WordPress request failed (${lastStatus}) for rsw_api=${label}`);
}
