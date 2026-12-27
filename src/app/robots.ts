import type { MetadataRoute } from "next";

import { seo } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  // Na Vercel, versões de teste (preview) não devem ser indexadas pelo Google.
  const isPreview =
    process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";

  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${seo.siteUrl}/sitemap.xml`,
  };
}
