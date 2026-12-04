import { loadScript, loadStylesheet } from "@/lib/forms/load-asset";
import { themeAsset } from "@/lib/site";
import { whenNearViewport } from "@/lib/when-near-viewport";

type Iti = { getNumber: () => string; destroy: () => void };

declare global {
  interface Window {
    intlTelInput?: (input: HTMLInputElement, options: object) => Iti;
  }
}

const scriptUrl = themeAsset("vendor/intl-tel-input/js/intlTelInput.min.js");
const styleUrl = themeAsset("vendor/intl-tel-input/css/intlTelInput.css");
/** Same utils build the theme loads (new-v2/script.js). */
const utilsUrl = "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/18.2.1/js/utils.js";

function fullPhoneInput(form: HTMLFormElement): HTMLInputElement {
  let full = form.querySelector<HTMLInputElement>('input[name="full_phone"]');
  if (!full) {
    full = document.createElement("input");
    full.type = "hidden";
    full.name = "full_phone";
    form.appendChild(full);
  }
  return full;
}

/**
 * Country-code picker on the form's phone field, as on WordPress. Returns a function that copies the
 * international number into full_phone (call it before submitting) and a cleanup function.
 */
export function attachPhonePicker(form: HTMLFormElement): { sync: () => void; destroy: () => void } {
  const phone = form.querySelector<HTMLInputElement>('input[type="tel"]');
  let iti: Iti | null = null;
  let destroyed = false;

  const sync = () => {
    if (!phone) return;
    fullPhoneInput(form).value = iti?.getNumber() || phone.value.trim();
  };

  const load = () => {
    if (!phone) return;
    loadStylesheet(styleUrl);
    loadScript(scriptUrl)
      .then(() => {
        if (destroyed || !window.intlTelInput || phone.closest(".iti")) return;
        phone.closest(".wpcf7-form-control-wrap, .form-group")?.classList.add("mobile-number");
        iti = window.intlTelInput(phone, {
          initialCountry: "in",
          separateDialCode: true,
          preferredCountries: ["in", "us", "gb", "au"],
          utilsScript: utilsUrl,
        });
        // The dial code width changes per country; keep the typed number clear of it.
        const fitPadding = () => {
          const flag = phone.closest(".iti")?.querySelector(".iti__selected-flag");
          const width = flag ? Math.ceil(flag.getBoundingClientRect().width) + 10 : 88;
          phone.style.setProperty("padding-left", `${width < 72 ? 88 : width}px`, "important");
        };
        phone.addEventListener("countrychange", () => {
          sync();
          window.setTimeout(fitPadding, 0);
        });
        window.setTimeout(fitPadding, 0);
      })
      .catch(() => undefined);
  };
  const cancelLoad = phone ? whenNearViewport(phone, load) : () => undefined;

  return {
    sync,
    destroy: () => {
      destroyed = true;
      cancelLoad();
      iti?.destroy();
    },
  };
}
