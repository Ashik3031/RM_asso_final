import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-licenses/crypto-trading");
export default function CryptoTradingLicensePage() {
  return <ServiceRouteView path="/business-licenses/crypto-trading" />;
}
