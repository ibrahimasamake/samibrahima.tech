import { ProjectPage, projectMetadata, projectParams } from "@/components/pages/project";

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<"/fr/projects/[slug]">) {
  return projectMetadata("fr", (await params).slug);
}

export default async function Page({ params }: PageProps<"/fr/projects/[slug]">) {
  return <ProjectPage locale="fr" slug={(await params).slug} />;
}
