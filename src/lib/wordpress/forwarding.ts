/** Visitor IP as seen by this server (first X-Forwarded-For hop, then X-Real-IP). */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "";
}

/**
 * Headers that let rsw-headless trust the visitor IP on server-to-server calls (chat, Contact Form 7).
 * Empty when REVALIDATE_SECRET is not set; WordPress then sees this server's IP.
 */
export function trustedClientHeaders(request: Request): Record<string, string> {
  const secret = process.env.REVALIDATE_SECRET;
  const ip = clientIp(request);
  return secret && ip ? { "x-rsw-secret": secret, "x-rsw-client-ip": ip } : {};
}
