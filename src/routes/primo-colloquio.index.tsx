import { createFileRoute } from "@tanstack/react-router";

import { SectionOverview } from "@/components/site/SectionViews";
import { getSection } from "@/content/pages";
import { pageHead } from "@/lib/seo";

const section = getSection("primo-colloquio");

export const Route = createFileRoute("/primo-colloquio/")({
  head: () => pageHead(section.label, section.seoDescription),
  component: SectionPage,
});

function SectionPage() {
  return <SectionOverview section={section} />;
}
