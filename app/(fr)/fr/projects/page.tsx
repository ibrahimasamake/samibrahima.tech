import { ProjectsPage, projectsMetadata } from "@/components/pages/projects";

export const metadata = projectsMetadata("fr");

export default function Page() {
  return <ProjectsPage locale="fr" />;
}
