import { createFileRoute, notFound } from "@tanstack/react-router";

import { SubPageView } from "@/components/site/SectionViews";
import { getSection, getSubPage } from "@/content/pages";
import { pageHead } from "@/lib/seo";

const section = getSection("primo-colloquio");

export const Route = createFileRoute("/primo-colloquio/$slug")({
  loader: ({ params }) => {
    const page = getSubPage("primo-colloquio", params.slug);
    if (!page) throw notFound();
    return { slug: page.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? getSubPage("primo-colloquio", loaderData.slug) : undefined;
    if (!page) return { meta: [{ title: "Pagina non trovata" }, { name: "robots", content: "noindex" }] };
    return pageHead(page.title, page.seoDescription);
  },
  component: SubPage,
});

function SubPage() {
  const { slug } = Route.useLoaderData();
  const page = getSubPage("primo-colloquio", slug)!;
  return <SubPageView section={section} page={page} />;
}
