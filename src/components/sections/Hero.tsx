import { ArrowDown, MapPin } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { HeroIllustration } from "@/components/ui/HeroIllustration";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { whatsappMessages } from "@/config/contact";
import { hero } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { renderAccent } from "@/lib/accent";
import { revealAt, stagger } from "@/lib/motion";

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[32rem] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[1.75rem] border border-navy-700/20"
      />
      <div className="relative aspect-[5/6] overflow-hidden rounded-[1.75rem] border border-navy-700/10 bg-white shadow-lift sm:aspect-[4/5]">
        <PhotoSlot
          slot="hero"
          eager
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 32rem, 92vw"
          fallback={<HeroIllustration />}
        />

        <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-navy-700/10 bg-white/95 py-2 pl-3 pr-4 text-[0.8125rem] font-semibold text-ink shadow-card backdrop-blur">
          <span className="relative flex size-2.5">
            <span className="ping-soft absolute inline-flex size-full rounded-full bg-frost-500" />
            <span className="relative inline-flex size-2.5 rounded-full bg-aqua-600" />
          </span>
          {hero.chipEmergency}
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-2xl border border-navy-700/10 bg-white/95 py-2.5 pl-3 pr-4 text-[0.8125rem] font-semibold text-ink shadow-card backdrop-blur">
          <span className="grid size-8 place-items-center rounded-lg bg-navy-700 text-white">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          {hero.chipLocation}
        </div>
      </div>
    </div>
  );
}

function FactsStrip() {
  return (
    <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-7 border-t border-navy-700/15 pt-8 min-[520px]:grid-cols-2 lg:mt-20 lg:grid-cols-4">
      {hero.facts.map((fact, index) => {
        const Icon = fact.icon;
        return (
          <li
            key={fact.title}
            className="reveal flex items-start gap-3.5"
            style={revealAt(index)}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-navy-700 shadow-card ring-1 ring-navy-700/10">
              <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold leading-snug text-ink">{fact.title}</p>
              <p className="text-sm leading-snug text-muted">{fact.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Hero() {
  return (
    <section
      id={sectionIds.top}
      aria-labelledby="hero-title"
      data-tone="light"
      className="relative isolate overflow-hidden bg-ice-100 pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 -z-10 opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(32_184_195/0.16),transparent)]"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-7">
            <h1 id="hero-title">
              <span
                className="eyebrow hero-in mb-6 flex max-w-[36rem] items-start gap-3 text-aqua-700 [--eyebrow-size:0.6875rem] sm:[--eyebrow-size:0.75rem]"
                style={stagger(0)}
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4em] hidden h-px w-8 shrink-0 bg-current opacity-50 sm:block"
                />
                <span className="text-balance leading-[1.5]">{hero.eyebrow}</span>
              </span>
              <span
                className="display-1 hero-in block text-ink"
                style={stagger(1)}
              >
                {renderAccent(hero.title)}
              </span>
            </h1>

            <p
              className="lead hero-in mt-7 max-w-[34rem] text-muted"
              style={stagger(2)}
            >
              {hero.lead}
            </p>

            <div
              className="hero-in mt-9 flex flex-col gap-3 sm:flex-row"
              style={stagger(3)}
            >
              <WhatsAppButton
                message={whatsappMessages.quote}
                size="lg"
                className="sm:min-w-[15.5rem]"
              >
                {hero.ctaPrimary}
              </WhatsAppButton>
              <ButtonLink
                href={`#${sectionIds.services}`}
                kind="secondary"
                size="lg"
              >
                {hero.ctaSecondary}
                <ArrowDown className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="hero-in lg:col-span-5" style={{ ...stagger(2) }}>
            <HeroVisual />
          </div>
        </div>

        <FactsStrip />
      </Container>
    </section>
  );
}
