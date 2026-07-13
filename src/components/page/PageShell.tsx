import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Footer } from "@/components/sections/Footer";
import { SubNav } from "./SubNav";

/**
 * PageShell — the standard frame for every inner (footer-linked) page:
 * scroll progress, glass sub-nav, the page content, and the shared footer.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <SubNav />
      <main className="flex flex-col pt-32 md:pt-40">{children}</main>
      <Footer />
    </>
  );
}
