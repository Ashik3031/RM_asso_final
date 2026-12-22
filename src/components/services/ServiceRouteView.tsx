import { notFound } from "next/navigation";
import { getServiceByPath } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "./ServicePageTemplate";

export function getServiceRouteMetadata(path: string) {
  const service = getServiceByPath(path);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.path,
    keywords: service.keywords,
    image: service.heroImage,
  });
}

export function ServiceRouteView({ path }: { path: string }) {
  const service = getServiceByPath(path);
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
