import { getServiceRouteMetadata, ServiceRouteView } from "@/components/services/ServiceRouteView";
export const metadata = getServiceRouteMetadata("/corporate-services/auditing");
export default function AuditingPage() {
  return <ServiceRouteView path="/corporate-services/auditing" />;
}
