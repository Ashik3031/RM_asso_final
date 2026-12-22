import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/partners/rak-innovation-city");
export default function RakInnovationCityPage() {
  return <ServiceRouteView path="/partners/rak-innovation-city" />;
}
