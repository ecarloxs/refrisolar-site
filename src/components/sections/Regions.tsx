import { ArrowUpRight } from "lucide-react";

import { CityChecker } from "@/components/sections/CityChecker";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatsappMessages } from "@/config/contact";
import { regionsSection } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { otherRegions, priorityRegions } from "@/config/regions";
import { cn } from "@/lib/cn";
import { revealAt } from "@/lib/motion";
import { whatsappLink } from "@/lib/whatsapp";

/** Marcador de "estação" do traçado: cheio = prioridade, vazado = sob consulta. */
function StationDot({ filled }: { filled: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-1 grid size-7 place-items-center rounded-full border-2 border-frost-500 bg-navy-900"
    >
      <span
        className={cn(
          "size-2.5 rounded-full",
          filled ? "bg-frost-500" : "border border-frost-500 bg-transparent",
        )}
      />
    </span>
  );
}

export function Regions({ index }: { index: string }) {
  return (
    <Section
      id={sectionIds.regions}
      tone="navy"
      labelledBy="regioes-titulo"
      className="overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-fade-radial pointer-events-none absolute inset-0 -z-10 opacity-50"
      />
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading
              id="regioes-titulo"
              index={index}
              eyebrow={regionsSection.eyebrow}
              title={regionsSection.title}
              lead={regionsSection.lead}
              tone="dark"
            />
            <div className="reveal mt-10">
              <CityChecker />
            </div>
          </div>

          {/* Traçado das regiões: a linha lembra a tubulação do sistema de refrigeração. */}
          <ol className="lg:col-span-7 lg:pt-4">
            {priorityRegions.map((region, i) => (
              <li
                key={region.id}
                className="reveal relative pb-12 pl-14"
                style={revealAt(i)}
              >
                <StationDot filled />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[13px] top-9 w-px bg-frost-500/70"
                />
                <p className="eyebrow text-frost-300">{region.tag}</p>
                <h3 className="display-2 mt-3 text-white">
                  {region.name}
                  <span className="ml-3 align-middle text-[0.45em] font-semibold tracking-normal text-muted-dark">
                    {region.state}
                  </span>
                </h3>
                <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-muted-dark">
                  {region.description}
                </p>
                <a
                  href={whatsappLink(whatsappMessages.city(region.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-frost-300 transition-colors hover:text-white"
                >
                  Orçamento em {region.name}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> pelo WhatsApp (abre em uma nova aba)</span>
                </a>
              </li>
            ))}

            <li
              className="reveal relative pl-14"
              style={revealAt(priorityRegions.length)}
            >
              <StationDot filled={false} />
              <span
                aria-hidden="true"
                className="absolute -top-12 left-[13px] h-[3.25rem] border-l border-dashed border-frost-500/70"
              />
              <p className="eyebrow text-frost-300">{otherRegions.tag}</p>
              <h3 className="display-3 mt-3 text-white">{otherRegions.name}</h3>
              <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-muted-dark">
                {otherRegions.description}
              </p>
            </li>
          </ol>
        </div>
      </Container>
    </Section>
  );
}
