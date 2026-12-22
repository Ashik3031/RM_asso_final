import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/commercial");
export default function CommercialLicensePage() {
  return <ServiceRouteView path="/business-licenses/commercial" />;
}
