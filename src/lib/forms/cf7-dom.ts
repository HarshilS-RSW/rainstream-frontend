/** CF7 REST feedback response (contact-form-7/v1/contact-forms/{id}/feedback). */
export type Cf7Response = {
  status?: string;
  message?: string;
  invalid_fields?: Array<{ field: string; message: string }>;
};

/** Form class per CF7 status, as CF7's own script sets it (drives the theme's response colours). */
const statusClass: Record<string, string> = {
  validation_failed: "invalid",
  acceptance_missing: "unaccepted",
  spam: "spam",
  aborted: "aborted",
  mail_sent: "sent",
  mail_failed: "failed",
};
const allStatusClasses = ["init", "submitting", ...Object.values(statusClass)];

export function setFormStatus(form: HTMLFormElement, status: string): void {
  const name = status === "submitting" ? "submitting" : (statusClass[status] ?? "failed");
  form.classList.remove(...allStatusClasses);
  form.classList.add(name);
  form.setAttribute("data-status", name);
}

function removeFieldError(control: Element): void {
  control.classList.remove("wpcf7-not-valid");
  control.setAttribute("aria-invalid", "false");
  control.closest(".wpcf7-form-control-wrap")?.querySelector(".wpcf7-not-valid-tip")?.remove();
}

export function clearValidation(form: HTMLFormElement): void {
  form.querySelectorAll(".wpcf7-not-valid").forEach(removeFieldError);
  form.querySelectorAll(".wpcf7-not-valid-tip").forEach((tip) => tip.remove());
  setResponseOutput(form, "");
}

/** Red tip under each invalid field, the same markup CF7 adds. */
export function showValidation(form: HTMLFormElement, fields: Cf7Response["invalid_fields"] = []): void {
  for (const { field, message } of fields) {
    const wrap = form.querySelector(`.wpcf7-form-control-wrap[data-name="${CSS.escape(field)}"]`);
    if (!wrap) continue;
    const control = wrap.querySelector(".wpcf7-form-control") ?? wrap.querySelector("input, select, textarea");
    control?.classList.add("wpcf7-not-valid");
    control?.setAttribute("aria-invalid", "true");
    const tip = document.createElement("span");
    tip.className = "wpcf7-not-valid-tip";
    tip.setAttribute("aria-hidden", "true");
    tip.textContent = message;
    wrap.appendChild(tip);
  }
}

/** Drops a field's error once the visitor edits it. */
export function clearFieldErrorOnEdit(event: Event): void {
  const control = event.target;
  if (control instanceof Element && control.classList.contains("wpcf7-not-valid")) removeFieldError(control);
}

export function setResponseOutput(form: HTMLFormElement, message: string): void {
  const output = form.querySelector(".wpcf7-response-output");
  if (!output) return;
  output.textContent = message;
  output.setAttribute("aria-hidden", message ? "false" : "true");
}
