import { ProcessPage, processMetadata } from "@/components/pages/process";

export const metadata = processMetadata("fr");

export default function Page() {
  return <ProcessPage locale="fr" />;
}
