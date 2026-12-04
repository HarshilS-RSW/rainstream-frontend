import { revalidateTag } from "next/cache";
import { after, NextResponse } from "next/server";
import { wordpressTag } from "@/lib/wordpress/client";

const pageTagPrefix = `${wordpressTag}:page:`;
/** Pages that list posts, so a new or edited post shows up there without a visitor waiting. */
const listingPaths = ["/", "/blog", "/work"];

/**
 * Called by the rsw-headless plugin when content or options are saved.
 * Body: { "tags": ["wp", "wp:page:/blog/slug"] }. Header: x-revalidate-secret.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { tags?: unknown };
  const requested = Array.isArray(body.tags) ? body.tags.filter((tag): tag is string => typeof tag === "string") : [];
  const tags = requested.filter((tag) => tag === wordpressTag || tag.startsWith(`${wordpressTag}:`));
  if (tags.length === 0) tags.push(wordpressTag);

  // The saved page must show the edit on its next visit; every other page keeps serving
  // its cached copy while it is rebuilt in the background, so visitors never wait.
  const savedPaths: string[] = [];
  for (const tag of tags) {
    if (tag.startsWith(pageTagPrefix)) {
      revalidateTag(tag, { expire: 0 });
      savedPaths.push(tag.slice(pageTagPrefix.length));
    } else {
      revalidateTag(tag, "max");
    }
  }

  // Visiting the pages starts their rebuild now, so the first real visitor already gets fresh content.
  const origin = new URL(request.url).origin;
  const warmUrls = [...new Set([...savedPaths, ...listingPaths])]
    .map((path) => new URL(path, origin))
    .filter((url) => url.origin === origin);
  after(() => Promise.allSettled(warmUrls.map((url) => fetch(url, { cache: "no-store" }))));

  return NextResponse.json({ revalidated: true, tags });
}
