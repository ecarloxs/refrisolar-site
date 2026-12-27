"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { WhatsAppIcon } from "@/components/brand/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { contact, whatsappMessages } from "@/config/contact";
import { mainNav, sectionIds } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";

interface HeaderProps {
  /** Logotipo renderizado no servidor (lê o arquivo original em public/brand). */
  logo: ReactNode;
}

const idFromHref = (href: string) => href.replace(/^\/?#/, "");

export function Header({ logo }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Header ganha fundo e borda depois que a página rola.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Destaca no menu a seção que está no centro da tela.
  useEffect(() => {
    const ids = [sectionIds.top, ...mainNav.map((item) => idFromHref(item.href))];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id === sectionIds.top ? null : entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // Menu móvel: Esc fecha, rolagem da página travada, fecha ao ampliar a tela.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
      />
      {/* Película atrás do menu móvel: toque fora do painel fecha o menu. */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-navy-950/45 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "border-ice-300/80 bg-ice-100/95 shadow-[0_10px_30px_-24px_rgb(6_26_51/0.5)] backdrop-blur-md"
            : "border-transparent bg-ice-100",
        )}
      >
        <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          <a
            href={`/#${sectionIds.top}`}
            className="flex min-h-11 min-w-0 shrink items-center rounded-md"
            onClick={() => setOpen(false)}
          >
            {logo}
            <span className="sr-only"> — ir para o início da página</span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const isActive = active === idFromHref(item.href);
                return (
                  <li key={item.href}>
                    <a
                      href={`/${item.href}`}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group/nav relative inline-flex min-h-11 items-center px-3.5 text-[0.9rem] font-medium transition-colors",
                        isActive
                          ? "text-navy-700"
                          : "text-muted hover:text-navy-700",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3.5 bottom-2 h-px origin-left bg-aqua-600 transition-transform duration-300 ease-out-expo",
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover/nav:scale-x-100",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(whatsappMessages.quote)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonClasses({ tone: "light", kind: "primary", size: "md" }),
                "min-h-11 gap-2.5 px-3 max-[359px]:hidden min-[430px]:px-4",
              )}
            >
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-lg bg-frost-500 text-navy-950 transition-transform duration-300 ease-out-expo group-hover/btn:-rotate-6 group-hover/btn:scale-110"
              >
                <WhatsAppIcon className="size-4" />
              </span>
              <span className="hidden min-[430px]:inline">Orçamento</span>
              <span className="sr-only min-[430px]:hidden">
                Solicitar orçamento
              </span>
              <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="menu-movel"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((value) => !value)}
              className="grid size-11 place-items-center rounded-xl border border-navy-700/20 text-navy-700 transition-colors hover:border-navy-700 hover:bg-white lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/*
          Menu móvel (padrão de "disclosure"). O painel fica SOBREPOSTO à página
          (absolute), e não no fluxo: assim, abrir ou fechar o menu não desloca o
          conteúdo e os links de âncora rolam até o lugar certo.
        */}
        <div
          id="menu-movel"
          inert={!open}
          className={cn(
            "absolute inset-x-0 top-full border-b border-ice-300/80 bg-ice-100 shadow-[0_28px_44px_-28px_rgb(6_26_51/0.55)] transition-[opacity,transform,visibility] duration-300 ease-out-expo lg:hidden",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div>
            <nav
              aria-label="Menu"
              className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain px-5 pb-8 pt-2 sm:px-8"
            >
              <ul className="divide-y divide-navy-700/10 border-t border-navy-700/10">
                {mainNav.map((item, index) => (
                  <li key={item.href}>
                    <a
                      href={`/${item.href}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center gap-4 py-2 text-xl font-semibold tracking-tight text-ink"
                    >
                      <span className="eyebrow w-6 text-aqua-700 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(whatsappMessages.quote)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonClasses({ tone: "light", kind: "primary", size: "lg" }),
                  "mt-6 w-full",
                )}
              >
                <span
                  aria-hidden="true"
                  className="grid size-8 place-items-center rounded-lg bg-frost-500 text-navy-950"
                >
                  <WhatsAppIcon className="size-[18px]" />
                </span>
                Solicitar orçamento
                <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
              </a>
              <p className="mt-4 text-center text-sm text-muted">
                WhatsApp comercial · {contact.whatsapp.display}
              </p>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
