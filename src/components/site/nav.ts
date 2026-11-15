import { EXTRA_LINKS, SECTIONS, type SectionKey } from "@/content/pages";

export type SubRoute =
  | "/gli-studi/$slug"
  | "/percorsi/$slug"
  | "/come-lavoro/$slug"
  | "/primo-colloquio/$slug";

export function subRoute(key: SectionKey): SubRoute {
  return `/${key}/$slug` as SubRoute;
}

export type NavChild =
  | { kind: "sub"; to: SubRoute; slug: string; label: string; short: string; image?: string | undefined }
  | { kind: "extra"; to: "/primo-colloquio/richiedi"; label: string; short: string };

export type NavItem = { key: SectionKey; label: string; to: `/${SectionKey}`; children: NavChild[] };

export const NAV: NavItem[] = SECTIONS.map((s) => {
  const children: NavChild[] = s.pages.map((p) => ({
    kind: "sub",
    to: subRoute(s.key),
    slug: p.slug,
    label: p.menuLabel,
    short: p.short,
    image: s.key === "percorsi" ? p.image : undefined,
  }));
  const extra = EXTRA_LINKS[s.key];
  if (extra) children.push({ kind: "extra", to: extra.href, label: extra.label, short: extra.short });
  return { key: s.key, label: s.label, to: s.path, children };
});
