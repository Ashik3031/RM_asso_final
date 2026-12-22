import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/industrial");
export default function IndustrialLicensePage() {
  return <ServiceRouteView path="/business-licenses/industrial" />;
}
