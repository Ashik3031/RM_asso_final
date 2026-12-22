import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-solutions/trademark-registration");
export default function TrademarkRegistrationPage() {
  return <ServiceRouteView path="/business-solutions/trademark-registration" />;
}
