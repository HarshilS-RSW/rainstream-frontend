import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Media } from "@/components/ui/Media";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { htmlProps } from "@/lib/html";
import type { Card, FormConfig, Section as PageSection } from "@/types/content";

export function HeroAbout({ props }: { props: Extract<PageSection, { type: "hero_about" }>["props"] }) {
  return (
    <Section surface="white" id="hero-section">
      <Container className="grid items-center gap-10 nav:grid-cols-2">
        <div>
          {props.eyebrow ? <p className="mb-3">{props.eyebrow}</p> : null}
          <Heading as="h1">
            <RichText html={props.title} />
          </Heading>
          {props.ctaText ? (
            <div className="mt-6">
              <Button href={props.ctaUrl}>{props.ctaText}</Button>
            </div>
          ) : null}
        </div>
        <Media image={props.image} className="h-auto w-full" priority />
      </Container>
    </Section>
  );
}

export function HeroForm({
  props,
  form,
}: {
  props: Extract<PageSection, { type: "hero_form" }>["props"];
  form: FormConfig;
}) {
  return (
    <Section surface="white" id="hero-section">
      <Container className="grid items-start gap-10 nav:grid-cols-2">
        <div>
          {props.eyebrow ? <p className="mb-3">{props.eyebrow}</p> : null}
          <Heading as="h1">
            <RichText html={props.title} />
            {props.highlight ? <span className="text-brand"> {props.highlight}</span> : null}
          </Heading>
          {props.description ? <p className="mt-5">{props.description}</p> : null}
        </div>
        <QuoteForm form={form} cf7={props.cf7} title={props.formTitle || "Request a quote"} />
      </Container>
    </Section>
  );
}

export function LogoCloud({ props }: { props: Extract<PageSection, { type: "logo_cloud" }>["props"] }) {
  if (!props.logos.length) return null;
  const logos = [...props.logos, ...props.logos];
  return (
    <Section id="trusted-clients">
      <Container>
        {props.title ? (
          <h3 className="mb-8 text-center text-[28px] font-semibold text-ink">
            <RichText html={props.title} />
          </h3>
        ) : null}
      </Container>
      <div className="overflow-hidden">
        <div className="logo-track flex w-max gap-4 px-5">
          {logos.map((logo, index) => (
            <div key={`${logo.url}-${index}`} className="flex h-20 w-44 items-center justify-center rounded-card bg-white px-4 shadow-card">
              <Media image={logo} className="max-h-12 w-auto object-contain" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function IndustryBand({ props }: { props: Extract<PageSection, { type: "industry_band" }>["props"] }) {
  return (
    <Section surface="dark" id="new-serving-industries">
      <Container>
        <Heading tone="inverse">
          <RichText html={props.title} />
        </Heading>
        {props.description ? <p className="mt-4 max-w-3xl text-white/80">{props.description}</p> : null}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {props.cards.map((card) => (
            <a key={card.title} href={card.url || "#"} className="overflow-hidden rounded-card bg-white text-ink shadow-card">
              <Media image={card.image} className="h-48 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-[22px] font-semibold" {...htmlProps(card.title)} />
                {card.excerpt ? <p className="mt-2 text-base">{card.excerpt}</p> : null}
              </div>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function StatsBand({ props }: { props: Extract<PageSection, { type: "stats_band" }>["props"] }) {
  return (
    <Section id="new-why-choose-rsw-section">
      <Container className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {props.title ? (
            <Heading>
              <RichText html={props.title} />
            </Heading>
          ) : null}
          {props.description ? <p className="mt-4">{props.description}</p> : null}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {props.cards.map((card) => (
              <a key={card.label} href={card.url || "#"} className="flex items-center gap-3 rounded-card bg-white p-4 shadow-card">
                {card.logo ? <Media image={card.logo} className="h-10 w-auto" /> : null}
                <span>
                  <strong className="text-brand">★ {card.rating}</strong>
                  {card.count ? <span className="text-muted"> / {card.count}</span> : null}
                  <span className="block text-base">{card.label}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {props.stats.map((stat) => (
            <div key={stat.value + stat.label} className="rounded-card bg-white p-5 shadow-card">
              <p className="text-[36px] font-semibold leading-none text-ink">{stat.value}</p>
              <p className="mt-2 text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Testimonials({ props }: { props: Extract<PageSection, { type: "testimonials" }>["props"] }) {
  if (!props.items.length) return null;
  return (
    <Section id="new-testimonials">
      <Container>
        <Heading>
          <RichText html={props.title || "Client Testimonials"} />
        </Heading>
        {props.description ? <p className="mt-3 max-w-3xl">{props.description}</p> : null}
        <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2">
          {props.items.map((item) => (
            <article key={item.name || item.title} className="w-[min(100%,420px)] shrink-0 snap-start rounded-card bg-white p-6 shadow-card">
              <div className="flex items-center gap-3">
                {item.image ? <Media image={item.image} className="h-14 w-14 rounded-full object-cover" /> : null}
                <div>
                  <h3 className="text-lg font-semibold">{item.name || item.title}</h3>
                  {item.platform ? <p className="text-base text-muted">{item.platform}</p> : null}
                </div>
              </div>
              <p className="mt-4 text-base">{item.review || item.excerpt}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSteps({ props }: { props: Extract<PageSection, { type: "process_steps" }>["props"] }) {
  return (
    <Section id="new-development-process-section">
      <Container>
        <Heading>
          <RichText html={props.title} />
        </Heading>
        {props.description ? <p className="mt-4 max-w-3xl">{props.description}</p> : null}
        <ol className="mt-8 grid gap-4 md:grid-cols-2 nav:grid-cols-3">
          {props.steps.map((step) => (
            <li key={step.step + step.label} className="rounded-card bg-white p-5 shadow-card">
              <p className="text-brand">{step.step}</p>
              <h3 className="mt-2 text-[22px] font-semibold text-ink">{step.label}</h3>
              {step.description ? <p className="mt-2 text-base">{step.description}</p> : null}
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function SplitBand({ props }: { props: Extract<PageSection, { type: "split_band" }>["props"] }) {
  return (
    <Section surface="white">
      <Container className="grid items-center gap-8 nav:grid-cols-2">
        <div>
          {props.eyebrow ? <p className="mb-2">{props.eyebrow}</p> : null}
          <Heading>
            <RichText html={props.title} />
          </Heading>
          {props.description ? <p className="mt-4">{props.description}</p> : null}
          {props.buttons?.length ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {props.buttons.map((button, index) => (
                <Button key={button.text} href={button.url} variant={index === 0 ? "primary" : "secondary"}>
                  {button.text}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
        {props.image ? <Media image={props.image} className="h-auto w-full rounded-card" /> : null}
      </Container>
    </Section>
  );
}

export function InnovativeBand({ props }: { props: Extract<PageSection, { type: "innovative_band" }>["props"] }) {
  return (
    <Section surface="white">
      <Container className="grid items-center gap-8 nav:grid-cols-2">
        <div>
          <Heading>
            <RichText html={props.title} />
          </Heading>
          {props.description ? <p className="mt-4">{props.description}</p> : null}
          {props.linkText ? (
            <div className="mt-6">
              <Button href={props.linkUrl || "#"}>{props.linkText}</Button>
            </div>
          ) : null}
        </div>
        {props.image ? <Media image={props.image} className="h-auto w-full" /> : null}
      </Container>
    </Section>
  );
}

export function TechLogos({ props }: { props: Extract<PageSection, { type: "tech_logos" }>["props"] }) {
  if (!props.items.length) return null;
  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {props.items.map((item) => (
            <div key={item.name || item.image?.url} className="flex h-16 w-28 items-center justify-center rounded-card bg-white px-3 shadow-card">
              {item.image ? <Media image={{ ...item.image, alt: item.name || item.image.alt }} className="max-h-10 w-auto" /> : item.name}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function CardGrid({
  eyebrow,
  title,
  ctaText,
  ctaUrl,
  items,
}: {
  eyebrow?: string;
  title: string;
  ctaText?: string;
  ctaUrl?: string;
  items: Card[];
}) {
  return (
    <Section id="new-case-study-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            {eyebrow ? <p className="mb-2 text-brand">{eyebrow}</p> : null}
            <Heading>
              <RichText html={title} />
            </Heading>
          </div>
          {ctaText ? <Button href={ctaUrl || "#"}>{ctaText}</Button> : null}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 nav:grid-cols-3">
          {items.map((item) => (
            <a key={item.title || item.url} href={item.url || "#"} className="overflow-hidden rounded-card bg-white shadow-card">
              {item.image ? <Media image={item.image} className="h-48 w-full object-cover" /> : null}
              <div className="p-5">
                <h3 className="text-[22px] font-semibold text-ink" {...htmlProps(item.title)} />
                {item.excerpt ? <p className="mt-2 text-base">{item.excerpt}</p> : null}
              </div>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function CtaBanner({ props }: { props: Extract<PageSection, { type: "cta_banner" }>["props"] }) {
  return (
    <Section surface="dark">
      <Container className="relative overflow-hidden rounded-card">
        {props.image ? <Media image={props.image} className="absolute inset-0 h-full w-full object-cover opacity-30" /> : null}
        <div className="relative max-w-3xl py-6">
          <Heading tone="inverse">
            <RichText html={props.heading} />
          </Heading>
          {props.description ? <p className="mt-4 text-white/80">{props.description}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {props.primaryText ? <Button href={props.primaryUrl} variant="primary">{props.primaryText}</Button> : null}
            {props.secondaryText ? <Button href={props.secondaryUrl} variant="white">{props.secondaryText}</Button> : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FaqAccordion({ props }: { props: Extract<PageSection, { type: "faq" }>["props"] }) {
  return (
    <Section id="faq-section">
      <Container className="max-w-[1100px]">
        <Heading>
          <RichText html={props.title} />
        </Heading>
        {props.description ? <p className="mt-3">{props.description}</p> : null}
        <div className="mt-8 space-y-3">
          {props.items.map((item) => (
            <details key={item.question} className="rounded-card bg-white px-5 py-4 shadow-card">
              <summary className="cursor-pointer text-[22px] font-semibold text-ink">{item.question}</summary>
              <div className="mt-3 text-base" dangerouslySetInnerHTML={{ __html: item.answer }} />
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedProject({ props }: { props: Extract<PageSection, { type: "featured_project" }>["props"] }) {
  return (
    <Section id="our-feature-project-section">
      <Container className="grid items-center gap-8 nav:grid-cols-2">
        <div>
          <Heading>
            <RichText html={props.title} />
          </Heading>
          {props.description ? <p className="mt-4">{props.description}</p> : null}
          {props.overview ? <p className="mt-4">{props.overview}</p> : null}
          {props.urlText ? (
            <div className="mt-6">
              <Button href={props.url}>{props.urlText}</Button>
            </div>
          ) : null}
        </div>
        <Media image={props.image || props.logo} className="h-auto w-full rounded-card" />
      </Container>
    </Section>
  );
}

export function FeatureGrid({ props }: { props: Extract<PageSection, { type: "feature_grid" }>["props"] }) {
  const dark = props.surface === "dark";
  return (
    <Section surface={dark ? "dark" : "gray"}>
      <Container>
        <Heading tone={dark ? "inverse" : "default"}>
          <RichText html={props.title} />
        </Heading>
        {props.description ? <p className={`mt-4 max-w-3xl ${dark ? "text-white/80" : ""}`}>{props.description}</p> : null}
        <div className="mt-8 grid gap-4 md:grid-cols-2 nav:grid-cols-3">
          {props.items.map((item) => (
            <article key={item.title} className="rounded-card bg-white p-5 text-ink shadow-card">
              {item.icon ? <Media image={item.icon} className="mb-3 h-10 w-10 object-contain" /> : null}
              {item.image ? <Media image={item.image} className="mb-3 h-40 w-full rounded-control object-cover" /> : null}
              <h3 className="text-[22px] font-semibold" {...htmlProps(item.title)} />
              {item.description ? <p className="mt-2 text-base">{item.description}</p> : null}
            </article>
          ))}
        </div>
        {props.linkText ? (
          <div className="mt-6">
            <Button href={props.linkUrl || "#"} variant={dark ? "white" : "primary"}>
              {props.linkText}
            </Button>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

export function ComparisonTable({ props }: { props: Extract<PageSection, { type: "comparison_table" }>["props"] }) {
  return (
    <Section surface="white" id="ai-integration">
      <Container>
        <Heading>
          <RichText html={props.title} />
        </Heading>
        {props.description ? <p className="mt-4">{props.description}</p> : null}
        <div className="mt-8 overflow-x-auto rounded-card bg-white shadow-card">
          <table className="w-full min-w-[640px] text-start text-base">
            <thead className="bg-ink text-white">
              <tr>
                {(props.headers.length ? props.headers : ["Feature", "Before", "With Rainstream"]).map((header) => (
                  <th key={header} className="px-4 py-3 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {props.rows.map((row) => (
                <tr key={row.feature} className="border-t border-line">
                  <td className="px-4 py-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-4 py-3">{row.left}</td>
                  <td className="px-4 py-3">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}

export function ContactSplit({
  props,
  form,
}: {
  props: Extract<PageSection, { type: "contact_split" }>["props"];
  form: FormConfig;
}) {
  return (
    <Section surface="gray" id="new-contact-page-section">
      <Container className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <QuoteForm form={form} title={props.eyebrow || "Contact Us"} />
        <div>
          <Heading as="h1">
            <RichText html={props.title} />
          </Heading>
          {props.description ? <p className="mt-4">{props.description}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {props.phones.map((phone) => (
              <a key={phone.value} href={`tel:${phone.value.replace(/\s/g, "")}`} className="rounded-pill border border-brand px-4 py-2 text-brand">
                {phone.label}: {phone.value}
              </a>
            ))}
            {props.emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="rounded-pill border border-brand px-4 py-2 text-brand">
                {email}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function OfficeMap({ props }: { props: Extract<PageSection, { type: "office_map" }>["props"] }) {
  const office = props.offices[0];
  if (!office) return null;
  return (
    <Section surface="white">
      <Container className="grid gap-6 lg:grid-cols-2">
        <div>
          <Heading>{office.name}</Heading>
          <p className="mt-4">{office.address}</p>
          {office.phone ? <p className="mt-2">{office.phone}</p> : null}
          {office.email ? <p className="mt-2">{office.email}</p> : null}
        </div>
        {office.map ? (
          <iframe title={`${office.name} office map`} src={office.map} className="h-80 w-full rounded-card border-0" loading="lazy" />
        ) : null}
      </Container>
    </Section>
  );
}
