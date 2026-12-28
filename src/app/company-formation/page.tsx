import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { CompanyFormationHubView } from "@/components/formation/CompanyFormationHubView";

export const metadata = buildMetadata({
  title: "Company Formation in Dubai & UAE | Mainland, Freezone & Offshore",
  description:
    "Compare Mainland, Freezone, and Offshore company formation in Dubai and across 65+ UAE jurisdictions with RichMan Associate.",
  path: "/company-formation",
});

export default function CompanyFormationHubPage() {
  const jurisdictions = getServicesByPaths([
    "/company-formation/mainland",
    "/company-formation/freezone",
    "/company-formation/offshore",
  ]);
  const licenses = getServicesByPaths([
    "/business-licenses/professional",
    "/business-licenses/commercial",
    "/business-licenses/industrial",
    "/business-licenses/ecommerce",
    "/business-licenses/general-trading",
    "/business-licenses/consultancy",
    "/business-licenses/crypto-trading",
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Company Formation", path: "/company-formation" },
            ])
          ),
        }}
      />
      <CompanyFormationHubView
        jurisdictions={jurisdictions}
        licenses={licenses}
      />
    </>
  );
}
