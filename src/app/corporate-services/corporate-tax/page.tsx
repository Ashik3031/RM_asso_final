import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/corporate-tax");
export default function CorporateTaxPage() {
  return <ServiceRouteView path="/corporate-services/corporate-tax" />;
}
