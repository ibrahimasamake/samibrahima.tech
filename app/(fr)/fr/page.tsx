import { HomePage, homeMetadata } from "@/components/pages/home";

export const metadata = homeMetadata("fr");

export default function Page() {
  return <HomePage locale="fr" />;
}
