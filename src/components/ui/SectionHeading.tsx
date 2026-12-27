import type { ReactNode } from "react";

import { renderAccent } from "@/lib/accent";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  index?: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

/** Rótulo técnico da seção: "01 ── Serviços". */
export function Eyebrow({
  index,
  children,
  tone = "light",
  className,
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "dark" ? "text-frost-300" : "text-aqua-700",
        className,
      )}
    >
      {index ? <span className="tabular-nums">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  id: string;
  index?: string;
  eyebrow: string;
  /** Texto com trechos entre *asteriscos* destacados em serifa itálica. */
  title: string;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <header
      className={cn(
        "reveal",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Eyebrow
        index={index}
        tone={tone}
        className={align === "center" ? "justify-center" : undefined}
      >
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={cn(
          "display-2 mt-5 max-w-[22ch]",
          align === "center" && "mx-auto",
          dark ? "text-white" : "text-ink",
        )}
      >
        {renderAccent(title)}
      </h2>
      {lead ? (
        <p
          className={cn(
            "lead mt-6 max-w-[40rem]",
            align === "center" && "mx-auto",
            dark ? "text-muted-dark" : "text-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}
