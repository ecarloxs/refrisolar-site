import { seo } from "@/config/seo";
import { renderSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = seo.socialImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderSocialImage();
}
