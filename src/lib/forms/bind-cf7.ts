import {
  clearFieldErrorOnEdit,
  clearValidation,
  setFormStatus,
  setResponseOutput,
  showValidation,
  type Cf7Response,
} from "@/lib/forms/cf7-dom";
import { attachPhonePicker } from "@/lib/forms/phone-picker";
import { preloadRecaptcha, recaptchaToken } from "@/lib/forms/recaptcha";

/** The theme sends main contact form (1296) leads to the thank-you page (functions.php custom_cf7_redirect). */
const thankYouByForm: Record<number, string> = { 1296: "/thank-you" };
/** Theme email dedupe error; WordPress shows only the field tip for it, not the generic box. */
const dedupeMessage = "An enquiry with this email was already submitted.";
const networkError = "There was an error trying to send your message. Please try again later.";

export type Cf7BindOptions = {
  recaptchaSiteKey: string;
  /** Hidden field values to fill before each submit, e.g. { position: "PHP Developer" }. */
  values?: () => Record<string, string> | undefined;
  onSent?: () => void;
  /** Called with the thank-you path after a successful send; omit to keep the success message in place. */
  redirect?: (path: string) => void;
};

function setHiddenValue(form: HTMLFormElement, name: string, value: string) {
  const input = form.querySelector<HTMLInputElement>(`input[type="hidden"][name="${CSS.escape(name)}"]`);
  if (input) input.value = value;
}

/**
 * Wires a Contact Form 7 form exactly as WordPress rendered it to /api/contact, the way CF7's own script does:
 * field tips, response box, status classes, reCAPTCHA v3, phone picker, files. Returns a cleanup.
 */
/** CF7 often inserts a <br> before [hidden full_phone]; drop those so the phone column isn't taller than siblings. */
function stripBreaksBeforeHidden(formEl: HTMLFormElement) {
  formEl.querySelectorAll("br").forEach((br) => {
    const next = br.nextElementSibling;
    if (next instanceof HTMLInputElement && next.type === "hidden") br.remove();
  });
}

export function bindCf7Form(formEl: HTMLFormElement, options: Cf7BindOptions): () => void {
  const formId = Number(formEl.querySelector<HTMLInputElement>('input[name="_wpcf7"]')?.value) || 0;
  formEl.closest(".wpcf7")?.classList.replace("no-js", "js");
  stripBreaksBeforeHidden(formEl);
  const submitButton = formEl.querySelector<HTMLInputElement | HTMLButtonElement>(".wpcf7-submit, [type='submit']");
  if (submitButton?.classList.contains("has-spinner") && !submitButton.nextElementSibling?.classList.contains("wpcf7-spinner")) {
    const spinner = document.createElement("span");
    spinner.className = "wpcf7-spinner";
    submitButton.after(spinner);
  }
  const phone = attachPhonePicker(formEl);
  let busy = false;

  const fillHiddenValues = () => {
    for (const [name, value] of Object.entries(options.values?.() ?? {})) setHiddenValue(formEl, name, value);
  };

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    clearValidation(formEl);
    setFormStatus(formEl, "submitting");
    if (submitButton) submitButton.disabled = true;

    phone.sync();
    fillHiddenValues();
    setHiddenValue(formEl, "page_title", document.title);
    setHiddenValue(formEl, "page_url", window.location.href);
    const data = new FormData(formEl);
    const token = await recaptchaToken(options.recaptchaSiteKey);
    if (token) data.set("_wpcf7_recaptcha_response", token);

    try {
      const response = await fetch("/api/contact", { method: "POST", body: data });
      const result = (await response.json()) as Cf7Response;
      const status = result.status ?? "mail_failed";
      setFormStatus(formEl, status);
      if (status === "validation_failed") showValidation(formEl, result.invalid_fields);
      const isDedupe = result.invalid_fields?.some((field) => field.message.includes(dedupeMessage));
      setResponseOutput(formEl, isDedupe ? "" : result.message || networkError);

      if (status === "mail_sent") {
        formEl.reset();
        formEl.querySelectorAll(".upload-container .file-name").forEach((name) => (name.textContent = ""));
        fillHiddenValues();
        options.onSent?.();
        const thankYou = thankYouByForm[formId];
        if (thankYou && options.redirect) options.redirect(thankYou);
      }
    } catch {
      setFormStatus(formEl, "mail_failed");
      setResponseOutput(formEl, networkError);
    } finally {
      busy = false;
      if (submitButton) submitButton.disabled = false;
    }
  };

  const onChange = (event: Event) => {
    clearFieldErrorOnEdit(event);
    const input = event.target;
    if (input instanceof HTMLInputElement && input.type === "file") {
      const name = input.closest(".upload-container")?.querySelector(".file-name");
      if (name) name.textContent = input.files?.[0]?.name ?? "";
    }
  };
  const onFocus = () => preloadRecaptcha(options.recaptchaSiteKey);

  fillHiddenValues();
  formEl.addEventListener("submit", onSubmit);
  formEl.addEventListener("input", clearFieldErrorOnEdit);
  formEl.addEventListener("change", onChange);
  formEl.addEventListener("focusin", onFocus, { once: true });
  return () => {
    formEl.removeEventListener("submit", onSubmit);
    formEl.removeEventListener("input", clearFieldErrorOnEdit);
    formEl.removeEventListener("change", onChange);
    formEl.removeEventListener("focusin", onFocus);
    phone.destroy();
  };
}
