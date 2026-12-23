import { StartProjectPage, startProjectMetadata } from "@/components/pages/start-project";

export const metadata = startProjectMetadata("fr");

export default function Page() {
  return <StartProjectPage locale="fr" />;
}
