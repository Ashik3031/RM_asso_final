import { notFound } from "next/navigation";
import { getServiceByPath } from "@/data/services";
import { getServiceRouteMetadata } from "@/components/services/ServiceRouteView";
import { FormationJurisdictionView } from "@/components/formation/FormationJurisdictionView";

const PATH = "/company-formation/offshore";

export const metadata = getServiceRouteMetadata(PATH);

export default function OffshorePage() {
  const service = getServiceByPath(PATH);
  if (!service) notFound();
  return <FormationJurisdictionView service={service} />;
}
