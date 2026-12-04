"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Cf7Form } from "@/components/forms/Cf7Form";
import type { FormConfig, QuoteModalConfig } from "@/types/content";

/** Same key as the theme script, so a dismissal on WordPress also counts here. */
const storageKey = "rsw_popup_dismissed_until";
const phoneSelector = 'input[type="tel"], input[name*="phone" i]:not([type="hidden"]), input[name*="mobile" i]:not([type="hidden"])';

function isDismissed() {
  try {
    return Number(localStorage.getItem(storageKey) || 0) > Date.now();
  } catch {
    return false;
  }
}

function dismiss(ms: number) {
  try {
    localStorage.setItem(storageKey, String(Date.now() + ms));
  } catch {}
}

function scrollProgress() {
  const scrolled = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight <= 0) return scrolled > 40 ? 1 : 0;
  return scrolled / docHeight;
}

/**
 * The theme's scroll-triggered quote modal (footer.php #rswQuoteModal + script.js "QUOTE MODAL"): opens once the
 * visitor scrolls past the configured %, and stays closed for the configured time after it is dismissed or sent.
 */
export function QuoteModal({ config, form }: { config: QuoteModalConfig; form: FormConfig }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const formWrapRef = useRef<HTMLDivElement>(null);
  const ratio = Math.min(Math.max(config.scrollPercent > 0 ? config.scrollPercent : 10, 0), 100) / 100;
  const dismissMs = Math.max(config.dismissMs, 1000);

  const close = useCallback(() => {
    setOpen(false);
    dismiss(dismissMs);
  }, [dismissMs]);

  useEffect(() => {
    if (isDismissed()) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (isDismissed()) {
          window.removeEventListener("scroll", onScroll);
          return;
        }
        if (scrollProgress() >= ratio) {
          window.removeEventListener("scroll", onScroll);
          setMounted(true);
          setOpen(true);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [ratio]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // The theme tags the phone field's group so the modal CSS can lay out the country picker.
  useEffect(() => {
    if (!mounted) return;
    formWrapRef.current?.querySelectorAll<HTMLInputElement>(phoneSelector).forEach((input) => {
      const group = input.closest(".form-group") ?? input.closest(".wpcf7-form-control-wrap") ?? input.parentElement;
      group?.classList.add("mobile-number", "rsw-qm-phone");
    });
  }, [mounted]);

  const onSent = useCallback(() => dismiss(dismissMs), [dismissMs]);
  const formData = form.html ? { id: form.formId, html: form.html } : null;

  return (
    <div
      id="rswQuoteModal"
      className={`rsw-qm${open ? " rsw-qm--active" : ""}`}
      hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-labelledby="rswQmTitle"
    >
      <div className="rsw-qm__backdrop" onClick={close} />
      <div className="rsw-qm__dialog" tabIndex={-1}>
        <aside className="rsw-qm__aside">
          <div className="rsw-qm__brand">
            <img className="rsw-qm__logo" src={config.logo} alt="Rainstream Technologies" width={224} height={46} loading="lazy" />
          </div>
          <ul className="rsw-qm__features">
            {config.points.map((point, index) => (
              <li key={index} className="rsw-qm__feature">
                <span className="rsw-qm__feature-icon" aria-hidden="true">
                  {point.logo ? (
                    <img src={point.logo} alt="" width={20} height={20} loading="lazy" className="rsw-qm__feature-icon-img" />
                  ) : point.icon ? (
                    <i className={point.icon} />
                  ) : null}
                </span>
                <p className="rsw-qm__feature-text">
                  {point.title ? <span className="rsw-qm__feature-title">{point.title}</span> : null}
                  {point.description ? <small className="rsw-qm__feature-sub">{point.description}</small> : null}
                </p>
              </li>
            ))}
          </ul>
          {config.badges.length ? (
            <div className="rsw-qm__review">
              {config.badges.map((badge) => (
                <a key={badge.logo} href={badge.url || "#"} className="rsw-qm__review-img-link" target="_blank" rel="noopener noreferrer">
                  <img className="rsw-qm__review-img" src={badge.logo} alt={badge.label} width={138} height={84} loading="lazy" />
                </a>
              ))}
            </div>
          ) : null}
        </aside>
        <div className="rsw-qm__main">
          <button type="button" className="rsw-qm__close" id="rsw-qm-close" aria-label="Close dialog" onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <h2 className="rsw-qm__title" id="rswQmTitle">
            <strong dangerouslySetInnerHTML={{ __html: config.title }} />
          </h2>
          <div className="rsw-qm__form-wrap" ref={formWrapRef}>
            {mounted && formData ? (
              <Cf7Form form={formData} recaptchaSiteKey={form.recaptchaSiteKey} onSent={onSent} redirect={false} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
