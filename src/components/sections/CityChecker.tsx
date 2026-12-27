"use client";

import { useId, useState } from "react";

import { WhatsAppIcon } from "@/components/brand/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { whatsappMessages } from "@/config/contact";
import { regionsSection } from "@/config/content";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Campo opcional: o visitante digita a cidade e o botão abre o WhatsApp com a
 * mensagem já preenchida. O botão funciona mesmo com o campo vazio — nenhum dado
 * é exigido antes do contato e nada é armazenado pelo site.
 */
export function CityChecker() {
  const inputId = useId();
  const [city, setCity] = useState("");
  const trimmed = city.trim();

  const message = trimmed
    ? whatsappMessages.region(trimmed)
    : whatsappMessages.regionGeneric;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7">
      <label
        htmlFor={inputId}
        className="text-[1.0625rem] font-semibold leading-snug text-white"
      >
        {regionsSection.checkerLabel}
      </label>
      <input
        id={inputId}
        type="text"
        name="cidade"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        maxLength={60}
        autoComplete="address-level2"
        placeholder={regionsSection.checkerPlaceholder}
        aria-describedby={`${inputId}-nota`}
        className="mt-3 h-12 w-full rounded-xl border border-white/20 bg-navy-950/60 px-4 text-base text-white placeholder:text-muted-dark focus:border-frost-300 focus:outline-none focus:ring-2 focus:ring-frost-300/40"
      />
      <p id={`${inputId}-nota`} className="mt-2 text-sm text-muted-dark">
        {regionsSection.checkerNote}
      </p>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonClasses({ tone: "dark", kind: "primary", size: "lg" }),
          "mt-5 w-full",
        )}
      >
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-lg bg-navy-950 text-white transition-transform duration-300 ease-out-expo group-hover/btn:-rotate-6 group-hover/btn:scale-110"
        >
          <WhatsAppIcon className="size-[18px]" />
        </span>
        {regionsSection.checkerCta}
        <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
      </a>
    </div>
  );
}
