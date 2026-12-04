"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { bindCf7Form } from "@/lib/forms/bind-cf7";
import type { Cf7FormData } from "@/types/content";

/**
 * A Contact Form 7 form exactly as WordPress renders it, submitted through /api/contact the way
 * CF7's own script does: field tips, response box, status classes, reCAPTCHA v3, phone picker, files.
 */
export function Cf7Form({
  form,
  recaptchaSiteKey,
  values,
  onSent,
  redirect = true,
}: {
  form: Cf7FormData;
  recaptchaSiteKey: string;
  /** Hidden field values to fill, e.g. { position: "PHP Developer" }. */
  values?: Record<string, string>;
  onSent?: () => void;
  /** false keeps the success message in place, like the theme's quote modal (no thank-you redirect). */
  redirect?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const onSentRef = useRef(onSent);
  const valuesRef = useRef(values);

  useEffect(() => {
    onSentRef.current = onSent;
    valuesRef.current = values;
  });

  useEffect(() => {
    const formEl = rootRef.current?.querySelector<HTMLFormElement>("form.wpcf7-form");
    if (!formEl) return;
    return bindCf7Form(formEl, {
      recaptchaSiteKey,
      values: () => valuesRef.current,
      onSent: () => onSentRef.current?.(),
      redirect: redirect ? (path) => router.push(path) : undefined,
    });
  }, [form.html, recaptchaSiteKey, redirect, router]);

  return <div ref={rootRef} className="rsw-cf7" dangerouslySetInnerHTML={{ __html: form.html }} />;
}
