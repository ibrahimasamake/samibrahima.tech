import { ServicePage, serviceMetadata, serviceParams } from "@/components/pages/service";

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  return serviceMetadata("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  return <ServicePage locale="en" slug={(await params).slug} />;
}
