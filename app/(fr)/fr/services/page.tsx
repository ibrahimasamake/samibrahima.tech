import { ServicesPage, servicesMetadata } from "@/components/pages/services";

export const metadata = servicesMetadata("fr");

export default function Page() {
  return <ServicesPage locale="fr" />;
}
