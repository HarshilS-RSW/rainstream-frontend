import type { Section } from "@/types/content";

export function FaqJsonLd({ sections }: { sections: Section[] }) {
  const faq = sections.find((section) => section.type === "faq");
  if (!faq || faq.type !== "faq" || !faq.props.items.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.props.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.replace(/<[^>]+>/g, "") },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
