"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Media } from "@/components/ui/Media";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import type { Section as PageSection } from "@/types/content";

function serviceCtaLabel(urlTitle: string | undefined, title: string | undefined) {
  const label = (urlTitle || "").trim();
  const name = (title || "").trim();
  if (!label || (name && label.toLowerCase() === name.toLowerCase())) return "Find Out More";
  return label;
}

export function ServiceGroups({ props }: { props: Extract<PageSection, { type: "service_groups" }>["props"] }) {
  const [active, setActive] = useState(0);
  const group = props.groups[active];

  return (
    <Section>
      <Container>
        <Heading>
          <RichText html={props.title} />
        </Heading>
        {props.description ? <RichText html={props.description} className="mt-4 block max-w-3xl" /> : null}
        <div className="mt-8 grid gap-6 nav:grid-cols-[280px_1fr]">
          <div className="flex gap-2 overflow-auto nav:flex-col">
            {props.groups.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`rounded-pill px-4 py-3 text-start ${index === active ? "bg-brand text-white" : "bg-white text-ink"}`}
                onClick={() => setActive(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          {group ? (
            <div className="rounded-card bg-white p-6 shadow-card md:p-8">
              <h3 className="flex items-center gap-3 text-[28px] font-semibold text-ink">
                {group.icon ? <Media image={group.icon} className="h-10 w-10 object-contain" /> : null}
                {group.title}
              </h3>
              <RichText html={group.description} className="mt-4 block" />
              {group.links.length ? (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {group.links.map((link) => (
                    <li key={link} className="rounded-control bg-surface px-3 py-2 text-base">
                      {link}
                    </li>
                  ))}
                </ul>
              ) : null}
              {group.url ? (
                <div className="mt-6">
                  <Button href={group.url} variant="secondary">
                    {serviceCtaLabel(group.urlTitle, group.title)}
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
