import { Cf7Form } from "@/components/forms/Cf7Form";
import { RichText } from "@/components/ui/RichText";
import type { Cf7FormData, FormConfig } from "@/types/content";

function FormHeading({ title }: { title: string }) {
  if (title.includes("<")) {
    return (
      <h2>
        <RichText html={title} />
      </h2>
    );
  }
  const words = title.split(" ");
  if (words.length < 2) return <h2>{title}</h2>;
  return (
    <h2>
      {words.slice(0, -1).join(" ")} <span className="primary-text">{words.at(-1)}</span>
    </h2>
  );
}

/**
 * Optional heading plus a WordPress Contact Form 7 form: the section's own form when the page set one
 * (industry, MCP, hire, packages, careers), otherwise the site contact form.
 */
export function QuoteForm({
  form,
  cf7,
  title = "Contact Us",
  values,
  onSent,
}: {
  form: FormConfig;
  cf7?: Cf7FormData | null;
  title?: string;
  values?: Record<string, string>;
  onSent?: () => void;
}) {
  const data = cf7 ?? (form.html ? { id: form.formId, html: form.html } : null);
  return (
    <>
      {title ? <FormHeading title={title} /> : null}
      {data ? <Cf7Form form={data} recaptchaSiteKey={form.recaptchaSiteKey} values={values} onSent={onSent} /> : null}
    </>
  );
}
