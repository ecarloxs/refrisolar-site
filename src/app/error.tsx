"use client";

import { useEffect } from "react";

import { Container } from "@/components/ui/Container";
import { WhatsAppButton, buttonClasses } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappMessages } from "@/config/contact";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section tone="ice" className="min-h-[70vh] py-24 sm:py-32">
      <Container>
        <p className="eyebrow text-aqua-700">Algo não saiu como esperado</p>
        <h1 className="display-1 mt-5 max-w-[16ch] text-ink">
          Não foi possível <em className="accent">carregar</em> esta página.
        </h1>
        <p className="lead mt-6 max-w-xl text-muted">
          Tente novamente em instantes. Se preferir, fale direto com a equipe da
          Refrisolar pelo WhatsApp.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className={buttonClasses({ kind: "primary", size: "lg" })}
          >
            Tentar novamente
          </button>
          <WhatsAppButton
            message={whatsappMessages.quote}
            kind="secondary"
            size="lg"
          >
            Falar pelo WhatsApp
          </WhatsAppButton>
        </div>
      </Container>
    </Section>
  );
}
