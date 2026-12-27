import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type SectionTone = "ice" | "white" | "dark" | "navy" | "brand";

const toneClasses: Record<SectionTone, string> = {
  ice: "bg-ice-100 text-body",
  white: "bg-white text-body",
  dark: "bg-navy-950 text-white",
  navy: "bg-navy-900 text-white",
  brand: "bg-navy-700 text-white",
};

const dataTone: Record<SectionTone, "light" | "dark" | "brand"> = {
  ice: "light",
  white: "light",
  dark: "dark",
  navy: "dark",
  brand: "brand",
};

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  /** `id` do título da seção, para nomear a região (acessibilidade). */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/** Seção da página com fundo, espaçamento vertical e região nomeada. */
export function Section({
  id,
  tone = "ice",
  labelledBy,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={dataTone[tone]}
      className={cn(
        "relative isolate py-20 sm:py-24 lg:py-32",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
