import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/business-solutions/bank-account-opening");
export default function BankAccountOpeningPage() {
  return <ServiceRouteView path="/business-solutions/bank-account-opening" />;
}
