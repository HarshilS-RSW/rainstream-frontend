"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { bindCf7Form } from "@/lib/forms/bind-cf7";

/** Wires the Contact Form 7 forms inside template markup (ThemeHtml) to /api/contact, like Cf7Form does. */
export function ThemeHtmlForms({ recaptchaSiteKey }: { recaptchaSiteKey: string }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const forms = document.querySelectorAll<HTMLFormElement>("[data-theme-html] form.wpcf7-form");
    const cleanups = Array.from(forms, (form) => bindCf7Form(form, { recaptchaSiteKey, redirect: (path) => router.push(path) }));
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname, recaptchaSiteKey, router]);

  return null;
}
