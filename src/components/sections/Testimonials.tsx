import { Quote } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials, testimonialsSection } from "@/config/content";
import { revealAt } from "@/lib/motion";

/**
 * Depoimentos REAIS. A seção só é exibida quando há itens em
 * `testimonials` (src/config/content.ts); nunca há depoimentos de exemplo.
 */
export function Testimonials({ index }: { index: string }) {
  if (testimonials.length === 0) return null;

  return (
    <Section id="depoimentos" tone="white" labelledBy="depoimentos-titulo">
      <Container>
        <SectionHeading
          id="depoimentos-titulo"
          index={index}
          eyebrow={testimonialsSection.eyebrow}
          title={testimonialsSection.title}
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <li
              key={`${item.author}-${i}`}
              className="reveal rounded-3xl border border-navy-700/10 bg-ice-100 p-7"
              style={revealAt(i)}
            >
              <figure className="flex h-full flex-col">
                <Quote
                  className="size-7 text-aqua-600"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <blockquote className="mt-4 text-[1.0625rem] leading-relaxed text-body">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-auto pt-6">
                  <p className="font-semibold text-ink">{item.author}</p>
                  {item.detail ? (
                    <p className="text-sm text-muted">{item.detail}</p>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
