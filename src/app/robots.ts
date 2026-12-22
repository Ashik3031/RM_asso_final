import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${COMPANY.domain}/sitemap.xml`,
    host: COMPANY.domain,
  };
}
