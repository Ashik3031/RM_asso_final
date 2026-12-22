import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/accounting");
export default function AccountingPage() {
  return <ServiceRouteView path="/corporate-services/accounting" />;
}
