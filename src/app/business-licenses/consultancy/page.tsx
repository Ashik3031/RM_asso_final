import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/consultancy");
export default function ConsultancyLicensePage() {
  return <ServiceRouteView path="/business-licenses/consultancy" />;
}
