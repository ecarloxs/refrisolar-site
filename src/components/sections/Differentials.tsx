import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentials } from "@/config/content";
import { sectionIds } from "@/config/navigation";
import { revealAt } from "@/lib/motion";

export function Differentials({ index }: { index: string }) {
  const bigNumber = differentials.bigNumber;
  const hasPlus = bigNumber.endsWith("+");
  const digits = hasPlus ? bigNumber.slice(0, -1) : bigNumber;

  return (
    <Section
      id={sectionIds.differentials}
      tone="dark"
      labelledBy="diferenciais-titulo"
      className="overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-fade-radial pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading
              id="diferenciais-titulo"
              index={index}
              eyebrow={differentials.eyebrow}
              title={differentials.title}
              tone="dark"
            />

            <div className="reveal mt-12 border-t border-white/15 pt-8">
              <p className="flex items-baseline font-bold leading-[0.85] tracking-[-0.05em] text-white"
                style={{
                  fontSize: "clamp(6rem, 4rem + 9vw, 11rem)",
                  fontStretch: "112%",
                }}
              >
                <span aria-hidden="true">{digits}</span>
                {hasPlus ? (
                  <span aria-hidden="true" className="text-frost-500">
                    +
                  </span>
                ) : null}
                <span className="sr-only">
                  {hasPlus ? `Mais de ${digits}` : digits}
                </span>
              </p>
              <p className="mt-4 max-w-[16rem] text-[0.9375rem] leading-snug text-muted-dark">
                {differentials.bigNumberCaption}
              </p>
            </div>
          </div>

          <ol className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-7">
            {differentials.items.map((item, i) => (
              <li
                key={item.title}
                className="reveal border-t border-white/15 py-7"
                style={revealAt(i % 2)}
              >
                <span className="eyebrow tabular-nums text-frost-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display-3 mt-3 text-white">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-dark">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
