"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { RichText } from "@/components/ui/RichText";
import type { Section } from "@/types/content";

export function HeroHome({ props }: { props: Extract<Section, { type: "hero_home" }>["props"] }) {
  const [index, setIndex] = useState(0);
  const slides = props.slides.filter((slide) => slide.text);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden bg-surface">
      {props.background ? (
        <Media image={props.background} className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80" priority />
      ) : null}
      <Container className="relative grid items-center gap-10 py-16 nav:grid-cols-2 nav:py-24">
        <div className="text-center nav:text-start">
          {props.eyebrow ? <p className="mb-4 text-ink">{props.eyebrow}</p> : null}
          <div className="grid">
            {(slides.length ? slides : [undefined]).map((item, itemIndex) => {
              const Title = itemIndex === index ? "h1" : "div";
              return (
                <div
                  key={`${item?.text || "slide"}-${itemIndex}`}
                  className={`col-start-1 row-start-1 ${itemIndex === index ? "" : "invisible"}`}
                  aria-hidden={itemIndex !== index}
                >
                  <Title className="text-[36px] font-semibold leading-[1.3] text-ink md:text-[44px] nav:text-[58px]">
                    <RichText html={props.titleBefore} />{" "}
                    {item ? <span className="text-brand">{item.text}</span> : null}{" "}
                    <RichText html={props.titleAfter} />
                  </Title>
                  <p className="mx-auto mt-5 max-w-xl nav:mx-0">{item?.description}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 nav:justify-start">
            {props.buttons.map((button, buttonIndex) => (
              <Button key={button.text} href={button.url} variant={buttonIndex === 0 ? "primary" : "secondary"}>
                {button.text}
              </Button>
            ))}
          </div>
          {props.platforms.length ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 nav:justify-start">
              {props.platforms.map((platform) => (
                <a key={platform.url} href={platform.link || platform.url} target="_blank" rel="noreferrer">
                  <Media image={platform} className="h-12 w-auto" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="grid h-[420px] min-h-[420px] place-items-center overflow-hidden">
          {slides.map((item, itemIndex) =>
            item.image ? (
              <Media
                key={`${item.text}-image`}
                image={item.image}
                className={`col-start-1 row-start-1 max-h-[420px] w-auto max-w-full object-contain ${itemIndex === index ? "" : "invisible"}`}
                priority={itemIndex === 0}
              />
            ) : null,
          )}
        </div>
      </Container>
    </section>
  );
}
