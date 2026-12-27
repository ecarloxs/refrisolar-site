"use client";

import { useEffect, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/brand/BrandIcons";
import { whatsappMessages } from "@/config/contact";
import { sectionIds } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Botão flutuante de WhatsApp.
 * Aparece depois que o visitante rola além do início da página e se esconde
 * quando a chamada final (que já tem o botão) está em tela.
 */
export function FloatingWhatsApp() {
  const [pastTop, setPastTop] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastTop(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const contactSection = document.getElementById(sectionIds.contact);
    if (!contactSection) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  const visible = pastTop && !contactInView;

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[480px] h-px w-px"
      />
      {/* Marco de navegação próprio; `inert` tira o atalho da tela e dos leitores enquanto está escondido. */}
      <aside aria-label="Contato rápido" inert={!visible}>
        <a
          href={whatsappLink(whatsappMessages.floating)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group/float fixed z-40 flex h-14 items-center justify-center gap-3 rounded-full bg-frost-500 text-navy-950 shadow-[0_18px_36px_-12px_rgb(6_26_51/0.55)] ring-1 ring-white/70 transition-[transform,opacity,background-color] duration-500 ease-out-expo hover:bg-frost-300 max-md:w-14 md:rounded-2xl md:px-5",
            "bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))]",
            visible
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-6 opacity-0",
          )}
        >
          <span
            aria-hidden="true"
            className="ping-soft absolute inset-0 -z-10 rounded-[inherit] bg-frost-500"
          />
          <WhatsAppIcon className="size-7 shrink-0 transition-transform duration-300 ease-out-expo group-hover/float:scale-110 md:size-6" />
          <span className="hidden text-[0.9375rem] font-semibold md:inline">
            Fale pelo WhatsApp
          </span>
          <span className="sr-only md:hidden">
            Falar com a Refrisolar pelo WhatsApp
          </span>
          <span className="sr-only"> (abre em uma nova aba)</span>
        </a>
      </aside>
    </>
  );
}
