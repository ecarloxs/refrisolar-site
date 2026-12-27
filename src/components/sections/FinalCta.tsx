import { MapPin } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { contact, whatsappMessages } from "@/config/contact";
import { finalCta } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { renderAccent } from "@/lib/accent";

export function FinalCta() {
  return (
    <Section
      id={sectionIds.contact}
      tone="brand"
      labelledBy="contato-titulo"
      className="overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-fade-radial pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      {/* Anéis concêntricos: eco do símbolo circular da marca */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 size-[600px] -translate-y-1/2 text-white sm:-right-24 lg:right-0"
      >
        <g fill="none" stroke="currentColor">
          <circle cx="300" cy="300" r="90" strokeOpacity="0.16" />
          <circle cx="300" cy="300" r="150" strokeOpacity="0.12" />
          <circle cx="300" cy="300" r="210" strokeOpacity="0.09" />
          <circle cx="300" cy="300" r="270" strokeOpacity="0.06" />
        </g>
      </svg>

      <Container>
        <div className="reveal max-w-3xl">
          <h2
            id="contato-titulo"
            className="display-2 max-w-[20ch] text-white"
          >
            {renderAccent(finalCta.title)}
          </h2>
          <p className="lead mt-6 max-w-xl text-ice-300">{finalCta.lead}</p>

          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <WhatsAppButton
              message={whatsappMessages.quote}
              tone="dark"
              kind="primary"
              size="lg"
              className="sm:min-w-[19rem]"
            >
              {finalCta.cta}
            </WhatsAppButton>
            <p className="text-[0.9375rem] leading-snug text-ice-300">
              <span className="block text-lg font-semibold text-white">
                {contact.whatsapp.display}
              </span>
              WhatsApp comercial
            </p>
          </div>

          <p className="mt-10 flex items-center gap-2.5 text-sm text-ice-300">
            <MapPin className="size-4 shrink-0 text-frost-300" aria-hidden="true" />
            {finalCta.note}
          </p>
        </div>
      </Container>
    </Section>
  );
}
