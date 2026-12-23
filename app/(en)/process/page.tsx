import { ProcessPage, processMetadata } from "@/components/pages/process";

export const metadata = processMetadata("en");

export default function Page() {
  return <ProcessPage locale="en" />;
}
