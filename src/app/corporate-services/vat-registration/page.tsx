import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/vat-registration");
export default function VatRegistrationPage() {
  return <ServiceRouteView path="/corporate-services/vat-registration" />;
}
