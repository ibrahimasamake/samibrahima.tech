import { RootShell, rootViewport } from "@/components/layout/root-shell";
import { NotFoundView } from "@/components/pages/not-found";

/**
 * The site has one root layout per language, so the 404 page (out/404.html,
 * served by GitHub Pages for every unknown URL) is built from this file.
 */
export const metadata = { title: "Page not found · Ibrahima Samake", robots: { index: false } };
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <NotFoundView locale="en" />
    </RootShell>
  );
}
