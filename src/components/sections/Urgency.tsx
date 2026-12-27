import { CalendarClock, Siren } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatsappMessages } from "@/config/contact";
import { urgency } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { revealAt } from "@/lib/motion";

function EmergencyPanel() {
  return (
    <article
      data-tone="dark"
      className="reveal relative flex flex-col overflow-hidden rounded-3xl bg-navy-950 p-7 text-white sm:p-9 lg:p-11"
    >
      <Siren
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 size-48 text-white/[0.06]"
        strokeWidth={1.2}
      />
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-fade-bottom pointer-events-none absolute inset-0 opacity-40"
      />

      <p className="eyebrow relative flex items-center gap-3 text-frost-300">
        <span className="relative flex size-2.5">
          <span className="ping-soft absolute inline-flex size-full rounded-full bg-frost-500" />
          <span className="relative inline-flex size-2.5 rounded-full bg-frost-500" />
        </span>
        {urgency.emergency.badge}
      </p>
      <h3 className="display-3 relative mt-5 max-w-[20ch] text-white lg:text-[2rem]">
        {urgency.emergency.title}
      </h3>
      <p className="relative mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted-dark">
        {urgency.emergency.text}
      </p>
      <div className="relative mt-9">
        <WhatsAppButton
          message={whatsappMessages.emergency}
          tone="dark"
          kind="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          {urgency.emergency.cta}
        </WhatsAppButton>
      </div>
    </article>
  );
}

function SchedulingPanel() {
  return (
    <article
      className="reveal relative flex flex-col overflow-hidden rounded-3xl border border-navy-700/10 bg-white p-7 shadow-card sm:p-9 lg:p-11"
      style={revealAt(1)}
    >
      <CalendarClock
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 size-48 text-navy-700/[0.06]"
        strokeWidth={1.2}
      />
      <p className="eyebrow relative flex items-center gap-3 text-aqua-700">
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
        {urgency.scheduling.badge}
      </p>
      <h3 className="display-3 relative mt-5 max-w-[20ch] text-ink lg:text-[2rem]">
        {urgency.scheduling.title}
      </h3>
      <p className="relative mt-4 max-w-md text-[1.0625rem] leading-relaxed text-muted">
        {urgency.scheduling.text}
      </p>
      <div className="relative mt-9">
        <WhatsAppButton
          message={whatsappMessages.scheduling}
          tone="light"
          kind="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          {urgency.scheduling.cta}
        </WhatsAppButton>
      </div>
    </article>
  );
}

export function Urgency({ index }: { index: string }) {
  return (
    <Section id={sectionIds.service} tone="ice" labelledBy="atendimento-titulo">
      <Container>
        <SectionHeading
          id="atendimento-titulo"
          index={index}
          eyebrow={urgency.eyebrow}
          title={urgency.title}
          lead={urgency.lead}
        />

        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {urgency.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-navy-700/15 bg-white px-4 py-2 text-sm font-semibold text-navy-700"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <EmergencyPanel />
          <SchedulingPanel />
        </div>

        <div className="mt-16 lg:mt-20">
          <h3 className="eyebrow reveal text-aqua-700">{urgency.stepsTitle}</h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {urgency.steps.map((step, i) => (
              <li
                key={step.title}
                className="reveal relative border-t border-navy-700/20 pt-6"
                style={revealAt(i)}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-0.5 w-12 bg-aqua-600"
                />
                <span className="eyebrow tabular-nums text-aqua-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="display-3 mt-3 text-ink">{step.title}</h4>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
