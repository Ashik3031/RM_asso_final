import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/aml-compliance");
export default function AmlCompliancePage() {
  return <ServiceRouteView path="/corporate-services/aml-compliance" />;
}
