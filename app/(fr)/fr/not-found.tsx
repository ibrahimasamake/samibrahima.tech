import { NotFoundView } from "@/components/pages/not-found";

export const metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return <NotFoundView locale="fr" />;
}
