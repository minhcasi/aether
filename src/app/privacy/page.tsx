import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { LegalContent } from "@/components/page/LegalContent";
import { privacy } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacy.intro,
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero eyebrow={privacy.eyebrow} title={privacy.title} />
      <LegalContent
        updated={privacy.updated}
        intro={privacy.intro}
        sections={privacy.sections}
      />
    </PageShell>
  );
}
