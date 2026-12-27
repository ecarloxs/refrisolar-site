import { business } from "@/config/business";
import { contact } from "@/config/contact";
import { seo } from "@/config/seo";
import { services } from "@/config/services";
import { internationalPhone } from "@/lib/whatsapp";

/**
 * Dados estruturados (JSON-LD, schema.org) do negócio.
 *
 * Só inclui o que foi informado pelo cliente: não há endereço, horário,
 * avaliações nem faixa de preço enquanto esses dados não existirem.
 */
export function buildLocalBusinessJsonLd(): Record<string, unknown> {
  const url = seo.siteUrl;
  const phone = internationalPhone();

  const paraiba = { "@type": "AdministrativeArea", name: "Paraíba" };

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${url}/#negocio`,
    name: business.name,
    alternateName: `${business.name} — ${business.segment}`,
    description: seo.description,
    url,
    telephone: phone,
    areaServed: [
      { "@type": "City", name: "Queimadas", containedInPlace: paraiba },
      { "@type": "City", name: "Campina Grande", containedInPlace: paraiba },
      paraiba,
    ],
    employee: {
      "@type": "Person",
      name: business.owner.name,
      jobTitle: business.owner.role,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: phone,
        availableLanguage: "Portuguese",
        areaServed: "BR",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de refrigeração e climatização",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  if (business.legalName) data.legalName = business.legalName;
  if (business.cnpj) data.taxID = business.cnpj;
  if (contact.email) data.email = contact.email;

  if (business.address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: [business.address.street, business.address.number]
        .filter(Boolean)
        .join(", "),
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: "BR",
    };
  }

  if (contact.instagram.url.trim()) {
    data.sameAs = [contact.instagram.url.trim()];
  }

  return data;
}

/** Serializa o JSON-LD escapando "<" para evitar injeção em <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
