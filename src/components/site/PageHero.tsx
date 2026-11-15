import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { SectionKey } from "@/content/pages";

type Crumb = { label: string; to?: `/${SectionKey}` };

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string | undefined;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-10 size-[26rem] blob bg-cream opacity-70" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-6 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div className="animate-rise">
          <nav aria-label="Percorso di navigazione" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-terracotta-ink">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="size-3" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-terracotta-ink">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-forest-deep">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
        </div>
        {image ? (
          <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms]">
            <div className="absolute -bottom-6 -left-6 size-40 rounded-full bg-sage/50" />
            <img
              src={image}
              alt=""
              width={1024}
              height={1280}
              className="arch relative aspect-[4/5] w-full object-cover shadow-float"
            />
          </div>
        ) : (
          <div className="relative hidden h-full min-h-64 lg:block">
            <div className="absolute right-10 top-0 size-56 blob bg-peach/70" />
            <div className="absolute bottom-0 right-40 size-36 rounded-full bg-sage/60" />
          </div>
        )}
      </div>
    </section>
  );
}
