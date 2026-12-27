import { ChevronDown } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/config/content";
import { sectionIds } from "@/config/navigation";

/** Perguntas frequentes com <details>/<summary>: acessível e sem JavaScript. */
export function Faq({ index }: { index: string }) {
  return (
    <Section id={sectionIds.faq} tone="white" labelledBy="duvidas-titulo">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="duvidas-titulo"
              index={index}
              eyebrow={faq.eyebrow}
              title={faq.title}
              className="lg:sticky lg:top-28"
            />
          </div>

          <div className="reveal divide-y divide-navy-700/10 border-y border-navy-700/10 lg:col-span-8">
            {faq.items.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-left text-[1.0625rem] font-semibold leading-snug text-ink transition-colors hover:text-navy-700">
                  {item.question}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-navy-700/20 text-navy-700 transition-[background-color,transform,color] duration-300 ease-out-expo group-open:rotate-180 group-open:bg-navy-700 group-open:text-white">
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[1rem] leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
