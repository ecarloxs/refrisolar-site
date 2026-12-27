import { ArrowUpRight, Check } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatsappMessages } from "@/config/contact";
import { servicesSection } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { serviceGroups, services, type Service } from "@/config/services";
import { cn } from "@/lib/cn";
import { revealAt } from "@/lib/motion";
import { keepHyphenated } from "@/lib/no-break";
import { whatsappLink } from "@/lib/whatsapp";

type CardTone = "light" | "dark" | "feature";

function toneFor(service: Service): CardTone {
  if (service.featured) return "feature";
  return service.group === "refrigeracao" ? "dark" : "light";
}

const cardTone: Record<CardTone, string> = {
  light:
    "border-navy-700/10 bg-white text-body shadow-card hover:-translate-y-1 hover:border-aqua-600/40 hover:shadow-lift",
  dark: "border-white/10 bg-navy-900 text-white hover:-translate-y-1 hover:border-frost-500/50 hover:shadow-lift",
  feature:
    "border-white/10 bg-navy-700 text-white hover:-translate-y-1 hover:shadow-lift",
};

// Texto secundário por tom de card. No azul institucional (navy-700) o cinza
// azulado de fundos escuros fica em 4,1:1; ice-300 sobe para 6,5:1.
const secondaryText: Record<CardTone, string> = {
  light: "text-muted",
  dark: "text-muted-dark",
  feature: "text-ice-300",
};

const iconTone: Record<CardTone, string> = {
  light:
    "bg-ice-100 text-navy-700 group-hover:bg-navy-700 group-hover:text-frost-300",
  dark: "bg-white/10 text-frost-300 group-hover:bg-frost-500 group-hover:text-navy-950",
  feature:
    "bg-white/10 text-frost-300 group-hover:bg-frost-500 group-hover:text-navy-950",
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const tone = toneFor(service);
  const Icon = service.icon;
  const onDark = tone !== "light";

  return (
    <li
      className={cn(
        "reveal",
        tone === "feature" ? "md:col-span-2 lg:col-span-4" : "lg:col-span-2",
      )}
      style={revealAt(index % 3)}
    >
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo sm:p-7",
          cardTone[tone],
          tone === "feature" && "lg:min-h-[22rem] lg:p-9",
        )}
      >
        {tone === "feature" ? (
          <div
            aria-hidden="true"
            className="bg-grid-dark mask-fade-radial pointer-events-none absolute inset-0 opacity-70"
          />
        ) : null}

        <div className="relative flex items-start justify-between">
          <span
            className={cn(
              "grid size-12 place-items-center rounded-2xl transition-colors duration-300",
              iconTone[tone],
            )}
          >
            <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span
            className={cn(
              "eyebrow tabular-nums",
              secondaryText[tone],
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p
          className={cn(
            "eyebrow relative mt-7",
            onDark ? "text-frost-300" : "text-aqua-700",
          )}
        >
          {serviceGroups[service.group].label}
        </p>
        <h3
          className={cn(
            "display-3 relative mt-2",
            onDark ? "text-white" : "text-ink",
            tone === "feature" && "lg:text-[2rem]",
          )}
        >
          {keepHyphenated(service.title)}
        </h3>
        <p
          className={cn(
            "relative mt-3 text-[0.9375rem] leading-relaxed",
            secondaryText[tone],
            tone === "feature" && "max-w-xl lg:text-base",
          )}
        >
          {service.description}
        </p>

        {service.highlights ? (
          <ul className="relative mt-5 space-y-2 text-[0.9375rem]">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check
                  className="size-4 shrink-0 text-frost-300"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="relative mt-auto pt-7">
          <a
            href={whatsappLink(whatsappMessages.service(service.quoteSubject))}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-lg text-[0.9375rem] font-semibold after:absolute after:inset-0 after:z-10 after:rounded-3xl after:content-['']",
              onDark ? "text-white" : "text-navy-700",
            )}
          >
            {servicesSection.cardCta}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-1"
              aria-hidden="true"
            />
            <span className="sr-only">
              {" "}
              de {service.title.toLowerCase()} pelo WhatsApp (abre em uma nova aba)
            </span>
          </a>
        </div>
      </article>
    </li>
  );
}

export function Services({ index }: { index: string }) {
  return (
    <Section id={sectionIds.services} tone="ice" labelledBy="servicos-titulo">
      <Container>
        <SectionHeading
          id="servicos-titulo"
          index={index}
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          lead={servicesSection.lead}
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
