import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/company-formation/offshore");
export default function OffshorePage() {
  return <ServiceRouteView path="/company-formation/offshore" />;
}
