/**
 * NAVEGAÇÃO
 *
 * `sectionIds` abaixo são os `id` das seções da página inicial.
 * `main` aparece no cabeçalho; `footer` aparece no rodapé.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const sectionIds = {
  top: "inicio",
  about: "sobre",
  services: "servicos",
  differentials: "diferenciais",
  team: "equipe",
  gallery: "galeria",
  regions: "regioes",
  service: "atendimento",
  faq: "duvidas",
  contact: "contato",
} as const;

export const mainNav: NavItem[] = [
  { label: "Sobre", href: `#${sectionIds.about}` },
  { label: "Serviços", href: `#${sectionIds.services}` },
  { label: "Diferenciais", href: `#${sectionIds.differentials}` },
  { label: "Galeria", href: `#${sectionIds.gallery}` },
  { label: "Regiões", href: `#${sectionIds.regions}` },
  { label: "Atendimento", href: `#${sectionIds.service}` },
];

export const footerNav: NavItem[] = [
  { label: "Início", href: `#${sectionIds.top}` },
  { label: "Sobre a Refrisolar", href: `#${sectionIds.about}` },
  { label: "Serviços", href: `#${sectionIds.services}` },
  { label: "Diferenciais", href: `#${sectionIds.differentials}` },
  { label: "Equipe", href: `#${sectionIds.team}` },
  { label: "Galeria", href: `#${sectionIds.gallery}` },
  { label: "Regiões atendidas", href: `#${sectionIds.regions}` },
  { label: "Atendimento", href: `#${sectionIds.service}` },
  { label: "Dúvidas frequentes", href: `#${sectionIds.faq}` },
];
