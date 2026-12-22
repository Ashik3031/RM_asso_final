import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/company-formation/freezone");
export default function FreezonePage() {
  return <ServiceRouteView path="/company-formation/freezone" />;
}
