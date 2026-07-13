import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { LegalContent } from "@/components/page/LegalContent";
import { terms } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: terms.intro,
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero eyebrow={terms.eyebrow} title={terms.title} />
      <LegalContent
        updated={terms.updated}
        intro={terms.intro}
        sections={terms.sections}
      />
    </PageShell>
  );
}
