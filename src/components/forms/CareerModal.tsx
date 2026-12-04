"use client";

import { useEffect } from "react";
import { QuoteForm } from "@/components/sections/QuoteForm";
import type { Cf7FormData, FormConfig } from "@/types/content";

/** "Apply Now!" popup from template-career.php; closes on overlay click, Escape and after a sent application. */
export function CareerModal({
  open,
  form,
  cf7,
  values,
  onClose,
}: {
  open: boolean;
  form: FormConfig;
  cf7: Cf7FormData;
  values?: Record<string, string>;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`career-modal-overlay${open ? " show" : ""}`} onClick={onClose} />
      <div className={`career-modal${open ? " show" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open} aria-label="Apply Now">
        <button type="button" className="career-close" aria-label="Close" onClick={onClose}>
          <i className="fa-solid fa-xmark icon" />
        </button>
        <h3 className="career-title">Apply Now!</h3>
        <div className="modal-body">
          <QuoteForm form={form} cf7={cf7} title="" values={values} onSent={onClose} />
        </div>
      </div>
    </>
  );
}
