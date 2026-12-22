import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/bookkeeping");
export default function BookkeepingPage() {
  return <ServiceRouteView path="/corporate-services/bookkeeping" />;
}
