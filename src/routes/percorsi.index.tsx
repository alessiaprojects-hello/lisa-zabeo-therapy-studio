import { createFileRoute } from "@tanstack/react-router";

import { SectionOverview } from "@/components/site/SectionViews";
import { getSection } from "@/content/pages";
import { pageHead } from "@/lib/seo";

const section = getSection("percorsi");

export const Route = createFileRoute("/percorsi/")({
  head: () => pageHead(section.label, section.seoDescription),
  component: SectionPage,
});

function SectionPage() {
  return <SectionOverview section={section} />;
}
