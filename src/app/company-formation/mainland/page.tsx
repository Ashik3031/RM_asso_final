import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/company-formation/mainland");
export default function MainlandPage() {
  return <ServiceRouteView path="/company-formation/mainland" />;
}
