import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/general-trading");
export default function GeneralTradingLicensePage() {
  return <ServiceRouteView path="/business-licenses/general-trading" />;
}
