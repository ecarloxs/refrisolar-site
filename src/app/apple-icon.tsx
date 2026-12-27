import { renderIcon } from "@/lib/social-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Ícone para a tela inicial do iPhone (precisa de fundo opaco). */
export default async function AppleIcon() {
  return renderIcon(size.width, { padded: true });
}
