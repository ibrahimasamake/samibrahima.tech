import { StartProjectPage, startProjectMetadata } from "@/components/pages/start-project";

export const metadata = startProjectMetadata("en");

export default function Page() {
  return <StartProjectPage locale="en" />;
}
