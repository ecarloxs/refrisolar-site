"use client";

import { useEffect } from "react";

import { archivo, instrumentSerif } from "@/lib/fonts";
import { whatsappLink } from "@/lib/whatsapp";

import "./globals.css";

/** Último recurso: erro no próprio layout raiz. Mantém o contato por WhatsApp acessível. */
export default function GlobalError({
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
    <html lang="pt-BR" className={`${archivo.variable} ${instrumentSerif.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-ice-100 px-6 text-center">
        <main>
          <h1 className="display-2 text-ink">Não foi possível carregar o site.</h1>
          <p className="lead mt-4 text-muted">
            Tente novamente em instantes ou fale com a Refrisolar pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => retry()}
              className="min-h-12 rounded-xl bg-navy-700 px-6 font-semibold text-white"
            >
              Tentar novamente
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-xl border border-navy-700/30 px-6 font-semibold text-navy-700"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
