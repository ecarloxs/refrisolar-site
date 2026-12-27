import { renderIcon } from "@/lib/social-image";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: símbolo original (public/brand/simbolo.*) ou monograma provisório. */
export default async function Icon() {
  return renderIcon(size.width);
}
