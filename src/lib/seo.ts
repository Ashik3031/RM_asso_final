import type { Metadata } from "next";
import { COMPANY } from "@/data/company";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  image = "/images/hero-dubai-poster.jpg",
}: PageSeoOptions): Metadata {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonical = `${COMPANY.domain}${cleanPath}`;
  const imageUrl = image.startsWith("http") ? image : `${COMPANY.domain}${image}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: COMPANY.name,
      locale: "en_AE",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1280,
          height: 720,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: "@_richmandubai",
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
