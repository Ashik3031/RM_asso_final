import type { ServiceData } from "./service-types";
import { FORMATION_AND_LICENSE_SERVICES } from "./services-formation";
import { CORPORATE_SERVICES } from "./services-corporate";
import { BUSINESS_SOLUTION_SERVICES } from "./services-solutions";

export * from "./service-types";

export const ALL_SERVICES: ServiceData[] = [
  ...FORMATION_AND_LICENSE_SERVICES,
  ...CORPORATE_SERVICES,
  ...BUSINESS_SOLUTION_SERVICES,
];

export function getServiceByPath(path: string): ServiceData | undefined {
  return ALL_SERVICES.find((s) => s.path === path);
}

export function getServicesByPaths(paths: string[]): ServiceData[] {
  return paths
    .map((p) => ALL_SERVICES.find((s) => s.path === p))
    .filter((x): x is ServiceData => Boolean(x));
}
