import { Check } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { revealAt } from "@/lib/motion";

export function About({ index }: { index: string }) {
  return (
    <Section id={sectionIds.about} tone="white" labelledBy="sobre-titulo">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <figure className="reveal relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-navy-700/10 bg-ice-200">
              <PhotoSlot
                slot="carlos"
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 92vw"
              />
            </div>
            <figcaption className="relative -mt-12 ml-4 mr-4 rounded-2xl border border-navy-700/10 bg-white px-5 py-4 shadow-lift sm:ml-6 sm:mr-auto sm:max-w-[22rem]">
              <p className="font-semibold leading-snug text-ink">
                {about.portraitCaption.name}
              </p>
              <p className="mt-0.5 text-sm text-muted">
                {about.portraitCaption.role}
              </p>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <SectionHeading
              id="sobre-titulo"
              index={index}
              eyebrow={about.eyebrow}
              title={about.title}
            />

            <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-body">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className="reveal" style={revealAt(i)}>
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="reveal mt-10 border-l-2 border-aqua-600 pl-6 font-serif text-[1.65rem] italic leading-snug text-navy-700 sm:text-[1.9rem]">
              {about.statement}
            </p>

            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {about.facts.map((fact, i) => (
                <li
                  key={fact}
                  className="reveal flex gap-3 text-[0.9375rem] leading-snug text-body"
                  style={revealAt(i)}
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-frost-100 text-aqua-700">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
