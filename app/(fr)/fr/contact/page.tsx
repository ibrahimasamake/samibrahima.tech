import { ContactPage, contactMetadata } from "@/components/pages/contact";

export const metadata = contactMetadata("fr");

export default function Page() {
  return <ContactPage locale="fr" />;
}
