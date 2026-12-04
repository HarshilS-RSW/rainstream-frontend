import { loadScript } from "@/lib/forms/load-asset";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const scriptUrl = (siteKey: string) => `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;

/** Starts loading reCAPTCHA v3 early (on first focus) so submit does not wait for it. */
export function preloadRecaptcha(siteKey: string): void {
  if (siteKey) loadScript(scriptUrl(siteKey)).catch(() => undefined);
}

/** Token for CF7's reCAPTCHA v3 check (action "contactform", as the CF7 plugin uses). Empty when unavailable. */
export async function recaptchaToken(siteKey: string): Promise<string> {
  if (!siteKey) return "";
  try {
    await loadScript(scriptUrl(siteKey));
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha) return "";
    await new Promise<void>((resolve) => grecaptcha.ready(resolve));
    return await grecaptcha.execute(siteKey, { action: "contactform" });
  } catch {
    return "";
  }
}
