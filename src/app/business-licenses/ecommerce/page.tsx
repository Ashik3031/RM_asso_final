import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/ecommerce");
export default function EcommerceLicensePage() {
  return <ServiceRouteView path="/business-licenses/ecommerce" />;
}
