import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-solutions/golden-visa");
export default function GoldenVisaPage() {
  return <ServiceRouteView path="/business-solutions/golden-visa" />;
}
