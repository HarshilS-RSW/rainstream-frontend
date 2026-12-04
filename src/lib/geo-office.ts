/** Same lookup and rules as the theme's header.php / footer.php geo script. */
const ukGroup = ["GB", "IE", "NO", "SE", "FI", "IS"];

let geoRequest: Promise<string | null> | null = null;

function countryCode(): Promise<string | null> {
  geoRequest ??= (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3000);
    try {
      const response = await fetch("https://get.geojs.io/v1/ip/geo.json", { signal: controller.signal, cache: "no-store" });
      const data = response.ok ? ((await response.json()) as { country_code?: string }) : null;
      return data?.country_code ?? null;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timeout);
    }
  })();
  return geoRequest;
}

/** Lower-case office country ("india", "uk", "germany", "usa") the visitor should see first. */
export async function visitorOffice(): Promise<string> {
  const code = await countryCode();
  if (code === "IN") return "india";
  if (code === "DE") return "germany";
  if (code && ukGroup.includes(code)) return "uk";
  return "usa";
}
