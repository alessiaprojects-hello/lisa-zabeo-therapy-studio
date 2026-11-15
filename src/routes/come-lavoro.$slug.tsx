import { createFileRoute, notFound } from "@tanstack/react-router";

import { SubPageView } from "@/components/site/SectionViews";
import { getSection, getSubPage } from "@/content/pages";
import { pageHead } from "@/lib/seo";

const section = getSection("come-lavoro");

export const Route = createFileRoute("/come-lavoro/$slug")({
  loader: ({ params }) => {
    const page = getSubPage("come-lavoro", params.slug);
    if (!page) throw notFound();
    return { slug: page.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? getSubPage("come-lavoro", loaderData.slug) : undefined;
    if (!page) return { meta: [{ title: "Pagina non trovata" }, { name: "robots", content: "noindex" }] };
    return pageHead(page.title, page.seoDescription);
  },
  component: SubPage,
});

function SubPage() {
  const { slug } = Route.useLoaderData();
  const page = getSubPage("come-lavoro", slug)!;
  return <SubPageView section={section} page={page} />;
}
