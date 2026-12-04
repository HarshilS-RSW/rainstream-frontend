import { NextResponse } from "next/server";
import { wordpressUrl } from "@/lib/wordpress/client";
import { trustedClientHeaders } from "@/lib/wordpress/forwarding";

const sessionCookie = "rsw_chatbot_sid";
const allowedFields = ["action", "message", "name", "email", "phone"];

/**
 * Forwards the theme chatbot widget to WordPress (rsw-headless `?rsw_api=chatbot`).
 * The session cookie lives on this domain and is passed through, so history and limits keep working.
 */
export async function POST(request: Request) {
  const incoming = await request.formData();
  const body = new URLSearchParams();
  for (const field of allowedFields) {
    const value = incoming.get(field);
    if (typeof value === "string") body.set(field, value);
  }

  const session = request.headers
    .get("cookie")
    ?.match(new RegExp(`(?:^|;\\s*)${sessionCookie}=([a-f0-9]{32})`))?.[1];
  const headers: Record<string, string> = {
    "content-type": "application/x-www-form-urlencoded",
    ...trustedClientHeaders(request),
  };
  if (session) headers.cookie = `${sessionCookie}=${session}`;

  const upstream = await fetch(`${wordpressUrl}/?rsw_api=chatbot`, { method: "POST", headers, body, cache: "no-store" });
  const result = await upstream.json().catch(() => ({ success: false, data: { message: "Chat is unavailable." } }));
  const response = NextResponse.json(result, { status: upstream.status });

  const issued = upstream.headers
    .getSetCookie()
    .map((cookie) => cookie.match(new RegExp(`^${sessionCookie}=([a-f0-9]{32})`))?.[1])
    .find(Boolean);
  if (issued) {
    response.cookies.set(sessionCookie, issued, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production" && new URL(request.url).protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return response;
}
