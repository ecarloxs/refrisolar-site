import { contact } from "@/config/contact";

/**
 * Monta o link do WhatsApp comercial no formato https://wa.me/<número>.
 * Com `message`, a conversa abre com o texto já preenchido.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp.number}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Número no formato internacional (+55 83 99917-6289) para dados estruturados. */
export function internationalPhone(): string {
  const digits = contact.whatsapp.number;
  const country = digits.slice(0, 2);
  const area = digits.slice(2, 4);
  const rest = digits.slice(4);
  const local = `${rest.slice(0, rest.length - 4)}-${rest.slice(-4)}`;
  return `+${country} ${area} ${local}`;
}
