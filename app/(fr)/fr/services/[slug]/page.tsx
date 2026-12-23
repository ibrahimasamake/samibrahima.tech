import { ServicePage, serviceMetadata, serviceParams } from "@/components/pages/service";

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: PageProps<"/fr/services/[slug]">) {
  return serviceMetadata("fr", (await params).slug);
}

export default async function Page({ params }: PageProps<"/fr/services/[slug]">) {
  return <ServicePage locale="fr" slug={(await params).slug} />;
}
