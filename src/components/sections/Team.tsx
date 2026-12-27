import { BadgeCheck, GraduationCap, HeartHandshake, type LucideIcon } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { revealAt } from "@/lib/motion";

const qualificationIcons: LucideIcon[] = [
  GraduationCap,
  BadgeCheck,
  HeartHandshake,
];

export function Team({ index }: { index: string }) {
  return (
    <Section id={sectionIds.team} tone="white" labelledBy="equipe-titulo">
      <Container>
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-navy-700/10 bg-ice-200 sm:aspect-[16/9] lg:aspect-[21/9]">
          <PhotoSlot
            slot="team"
            sizes="(min-width: 1280px) 1160px, 92vw"
          />
          <p className="absolute bottom-4 left-4 rounded-full border border-navy-700/10 bg-white/95 px-4 py-2 text-[0.8125rem] font-semibold text-ink shadow-card backdrop-blur">
            {team.bannerCaption}
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="equipe-titulo"
              index={index}
              eyebrow={team.eyebrow}
              title={team.title}
            />
          </div>
          <div className="lg:col-span-6 lg:pt-10">
            <p className="reveal text-[1.0625rem] leading-relaxed text-body">
              {team.text}
            </p>

            <ul className="mt-8 divide-y divide-navy-700/10 border-y border-navy-700/10">
              {team.qualifications.map((item, i) => {
                const Icon = qualificationIcons[i % qualificationIcons.length];
                return (
                  <li
                    key={item.title}
                    className="reveal flex gap-4 py-5"
                    style={revealAt(i)}
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-frost-100 text-aqua-700">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {team.credentials.length > 0 ? (
              <div className="mt-8">
                {/* check-content: ignore — este bloco só aparece quando há credenciais reais cadastradas */}
                <h3 className="eyebrow text-aqua-700">Formação e certificações</h3>
                <ul className="mt-4 space-y-2 text-[0.9375rem] text-body">
                  {team.credentials.map((credential) => (
                    <li key={credential.title}>
                      <span className="font-semibold text-ink">
                        {credential.title}
                      </span>
                      {credential.issuer ? ` — ${credential.issuer}` : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
