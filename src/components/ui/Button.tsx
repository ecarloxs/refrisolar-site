import type { ReactNode } from "react";

import { WhatsAppIcon } from "@/components/brand/BrandIcons";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";

export type ButtonTone = "light" | "dark";
export type ButtonKind = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

interface StyleOptions {
  tone?: ButtonTone;
  kind?: ButtonKind;
  size?: ButtonSize;
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-3 rounded-xl font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo active:translate-y-px";

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-4 text-[0.9375rem]",
  lg: "min-h-14 px-5 text-base sm:px-6",
};

const variants: Record<ButtonTone, Record<ButtonKind, string>> = {
  light: {
    primary:
      "bg-navy-700 text-white shadow-[0_14px_28px_-14px_rgb(22_75_133/0.75)] hover:bg-navy-800 hover:shadow-[0_18px_32px_-14px_rgb(22_75_133/0.85)]",
    secondary:
      "border border-navy-700/25 bg-transparent text-navy-700 hover:border-navy-700 hover:bg-white",
  },
  dark: {
    primary:
      "bg-frost-500 text-navy-950 shadow-[0_14px_28px_-14px_rgb(32_184_195/0.6)] hover:bg-frost-300",
    secondary:
      "border border-white/25 bg-transparent text-white hover:border-white/70 hover:bg-white/10",
  },
};

const tiles: Record<ButtonTone, Record<ButtonKind, string>> = {
  light: {
    primary: "bg-frost-500 text-navy-950",
    secondary: "bg-navy-700 text-white",
  },
  dark: {
    primary: "bg-navy-950 text-white",
    secondary: "bg-white/15 text-white",
  },
};

/** Classes de botão, reutilizáveis em <a>, <button> ou <Link>. */
export function buttonClasses({
  tone = "light",
  kind = "primary",
  size = "md",
}: StyleOptions = {}): string {
  return cn(base, sizes[size], variants[tone][kind]);
}

/** Pequeno quadrado do ícone do WhatsApp, com microinteração ao passar o mouse. */
function WhatsAppTile({ tone, kind }: { tone: ButtonTone; kind: ButtonKind }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-lg transition-transform duration-300 ease-out-expo group-hover/btn:-rotate-6 group-hover/btn:scale-110",
        tiles[tone][kind],
      )}
    >
      <WhatsAppIcon className="size-[18px]" />
    </span>
  );
}

interface WhatsAppButtonProps extends StyleOptions {
  /** Mensagem pré-preenchida da conversa. */
  message: string;
  children: ReactNode;
  className?: string;
}

/** Botão que abre o WhatsApp comercial com uma mensagem contextualizada. */
export function WhatsAppButton({
  message,
  children,
  tone = "light",
  kind = "primary",
  size = "md",
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonClasses({ tone, kind, size }), className)}
    >
      <WhatsAppTile tone={tone} kind={kind} />
      <span className="text-balance text-center">{children}</span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  );
}

interface ButtonLinkProps extends StyleOptions {
  href: string;
  children: ReactNode;
  className?: string;
}

/** Botão de navegação interna (âncoras da página). */
export function ButtonLink({
  href,
  children,
  tone = "light",
  kind = "secondary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(buttonClasses({ tone, kind, size }), className)}
    >
      {children}
    </a>
  );
}
