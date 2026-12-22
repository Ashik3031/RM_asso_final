import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/professional");
export default function ProfessionalLicensePage() {
  return <ServiceRouteView path="/business-licenses/professional" />;
}
