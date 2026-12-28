import type { ServiceData } from "@/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { LicenseServiceView } from "./LicenseServiceView";
import { CorporateServiceView } from "./CorporateServiceView";
import { SolutionServiceView } from "./SolutionServiceView";

interface ServicePageTemplateProps {
  service: ServiceData;
}

function resolveDefaultConsultationOption(service: ServiceData): string {
  const slugMap: Record<string, string> = {
    accounting: "Accounting & Bookkeeping Package",
    bookkeeping: "Accounting & Bookkeeping Package",
    auditing: "Auditing Services",
    "corporate-tax": "Corporate Tax & VAT Compliance",
    "vat-registration": "Corporate Tax & VAT Compliance",
    "aml-compliance": "AML Compliance",
    "crypto-trading": "Crypto Trading License",
    "bank-account-opening": "Bank Account Opening Assistance",
    "trademark-registration": "Trademark Registration",
    "golden-visa": "UAE Golden Visa",
    "rak-innovation-city": "Freezone Company Formation",
  };
  return slugMap[service.slug] ?? "General Business Advisory";
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const defaultConsultationOption = resolveDefaultConsultationOption(service);

  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: service.categoryLabel, path: service.categoryHref },
      { name: service.title, path: service.path },
    ]),
    serviceSchema({
      name: service.title,
      description: service.seoDescription,
      path: service.path,
      serviceType: service.categoryLabel,
    }),
    ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {service.variant === "license" && (
        <LicenseServiceView
          service={service}
          defaultConsultationOption={defaultConsultationOption}
        />
      )}

      {service.variant === "solution" && (
        <SolutionServiceView
          service={service}
          defaultConsultationOption={defaultConsultationOption}
        />
      )}

      {(service.variant === "accounting" ||
        service.variant === "tax" ||
        service.variant === "formation") && (
        <CorporateServiceView
          service={service}
          defaultConsultationOption={defaultConsultationOption}
        />
      )}
    </>
  );
}
