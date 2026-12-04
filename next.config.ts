import type { NextConfig } from "next";
import { noindexRobots, siteIndexable } from "./src/lib/indexing";

const wordpress = new URL(process.env.WORDPRESS_URL ?? "http://localhost/rsw-web");
const wordpressPath = wordpress.pathname.replace(/\/$/, "");

const nextConfig: NextConfig = {
  // next dev only serves its JS to localhost by default; without it pages don't hydrate and forms submit as plain GET.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*", ...(process.env.ALLOWED_DEV_ORIGINS?.split(",").filter(Boolean) ?? [])],
  images: {
    remotePatterns: [
      {
        protocol: wordpress.protocol.replace(":", "") as "http" | "https",
        hostname: wordpress.hostname,
        port: wordpress.port,
        pathname: `${wordpressPath}/wp-content/**`,
      },
    ],
    dangerouslyAllowSVG: true,
    dangerouslyAllowLocalIP: wordpress.hostname === "localhost",
  },
  // Covers every response (pages, images, files), unlike the meta tag, which only HTML pages carry.
  async headers() {
    return siteIndexable ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: noindexRobots }] }];
  },
};

export default nextConfig;
