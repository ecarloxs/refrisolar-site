import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { InstagramIcon, WhatsAppIcon } from "@/components/brand/BrandIcons";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { business } from "@/config/business";
import { contact, whatsappMessages } from "@/config/contact";
import { footer } from "@/config/content";
import { footerNav } from "@/config/navigation";
import { services } from "@/config/services";
import { whatsappLink } from "@/lib/whatsapp";

const linkClass =
  "inline-flex min-h-11 items-center text-[0.9375rem] text-muted-dark transition-colors hover:text-white lg:min-h-9";

const headingClass = "eyebrow mb-4 text-frost-300";

export function Footer() {
  const instagram = contact.instagram.url.trim();
  const address = business.address;
  const year = new Date().getFullYear();

  return (
    <footer
      data-tone="dark"
      className="relative overflow-hidden bg-navy-950 pt-16 text-white sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark mask-fade-bottom pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo surface="dark" className="h-11" stackedClassName="h-20" />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-muted-dark">
              {footer.about}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappLink(whatsappMessages.quote)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Refrisolar (abre em uma nova aba)"
                className="grid size-11 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:border-frost-300 hover:bg-white/10 hover:text-frost-300"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram da Refrisolar${contact.instagram.handle ? ` (${contact.instagram.handle})` : ""} (abre em uma nova aba)`}
                  className="grid size-11 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:border-frost-300 hover:bg-white/10 hover:text-frost-300"
                >
                  <InstagramIcon className="size-5" />
                </a>
              ) : null}
            </div>
          </div>

          <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
            <h2 className={headingClass}>{footer.navTitle}</h2>
            <ul>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>{footer.servicesTitle}</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={whatsappLink(whatsappMessages.service(service.quoteSubject))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {service.title}
                    <span className="sr-only"> (orçamento pelo WhatsApp, abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>{footer.contactTitle}</h2>
            <ul className="space-y-4 text-[0.9375rem] text-muted-dark">
              <li>
                <a
                  href={whatsappLink(whatsappMessages.quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/wa inline-flex min-h-11 items-center gap-2 text-lg font-semibold text-white"
                >
                  {contact.whatsapp.display}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-frost-300 transition-transform duration-300 group-hover/wa:-translate-y-0.5 group-hover/wa:translate-x-0.5"
                  />
                  <span className="sr-only"> WhatsApp comercial (abre em nova aba)</span>
                </a>
                <p className="mt-1">WhatsApp comercial</p>
              </li>
              <li className="flex gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-frost-300"
                />
                <span>
                  {address
                    ? `${[address.street, address.number].filter(Boolean).join(", ")}${address.district ? ` — ${address.district}` : ""}, ${address.city}/${address.state}`
                    : "Queimadas e Campina Grande — PB, com atendimento em outras cidades da Paraíba mediante avaliação de deslocamento."}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-frost-300"
                />
                <span>
                  {business.openingHours
                    ? business.openingHours
                    : "Atendimento aos sábados e emergencial. Combine pelo WhatsApp."}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name} — {business.segment}. {footer.rights}
          </p>
          <p>
            {business.legalName ? `${business.legalName} · ` : ""}
            {business.cnpj ? `CNPJ ${business.cnpj} · ` : ""}
            Responsável: {business.owner.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
