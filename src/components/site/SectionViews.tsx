import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { CtaBand } from "./CtaBand";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { subRoute } from "./nav";
import { EXTRA_LINKS, SECTIONS, type Section, type SubPage } from "@/content/pages";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SectionOverview({ section }: { section: Section }) {
  const extra = EXTRA_LINKS[section.key];
  const hasImages = section.pages.some((p) => p.image);
  return (
    <>
      <PageHero
        eyebrow={section.eyebrow}
        title={section.title}
        lead={section.lead}
        image={section.image}
        crumbs={[{ label: section.label }]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <ul className={hasImages ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-6 md:grid-cols-2 lg:grid-cols-3"}>
          {section.pages.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 90}>
              <Link
                to={subRoute(section.key)}
                params={{ slug: p.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-float"
              >
                {p.image && (
                  <div className="overflow-hidden">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      width={1024}
                      height={1280}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-3 text-3xl">{p.menuLabel}</h2>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    Scopri <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          {extra && (
            <Reveal as="li" delay={section.pages.length * 90}>
              <Link
                to={extra.href}
                className="group flex h-full flex-col justify-between rounded-[2rem] bg-forest p-7 text-primary-foreground transition-all duration-500 hover:-translate-y-1 hover:shadow-float"
              >
                <span className="eyebrow text-peach">Prenota</span>
                <div>
                  <h2 className="mt-3 text-3xl text-cream">{extra.label}</h2>
                  <p className="mt-3 text-sm text-cream/80">{extra.short}</p>
                </div>
                <ArrowUpRight className="mt-6 size-6 text-peach transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          )}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

export function SubPageView({ section, page }: { section: Section; page: SubPage }) {
  const siblings = section.pages.filter((p) => p.slug !== page.slug);
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        image={page.image}
        crumbs={[{ label: section.label, to: section.path }, { label: page.menuLabel }]}
      />

      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="grid gap-6">
            {page.blocks.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {page.blocks.map((b, i) => (
                  <Reveal
                    key={b.title}
                    delay={i * 80}
                    className="rounded-[2rem] border border-border/70 bg-card p-8"
                  >
                    <span className="block h-1 w-10 rounded-full bg-terracotta" />
                    <h2 className="mt-5 text-2xl md:text-3xl">{b.title}</h2>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{b.text}</p>
                  </Reveal>
                ))}
              </div>
            )}

            {page.list && (
              <Reveal className="grain relative overflow-hidden rounded-[2rem] bg-sage-soft p-8 md:p-10">
                <h2 className="text-3xl">{page.list.title}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {page.list.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.95rem] text-forest-deep">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-forest text-cream">
                        <Check className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {page.faq && (
              <Reveal className="rounded-[2rem] border border-border/70 bg-card px-8 py-4">
                <Accordion type="single" collapsible>
                  {page.faq.map((f) => (
                    <AccordionItem key={f.q} value={f.q}>
                      <AccordionTrigger className="py-6 font-display text-xl font-normal text-forest-deep hover:no-underline md:text-2xl">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] bg-cream p-7">
              <p className="eyebrow">{section.label}</p>
              <ul className="mt-4 grid gap-1">
                {section.pages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={subRoute(section.key)}
                      params={{ slug: p.slug }}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-forest-deep transition-colors hover:bg-cream-soft"
                      activeProps={{ className: "bg-background font-semibold" }}
                    >
                      {p.menuLabel}
                      <ArrowUpRight className="size-4 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {siblings.length === 0 && null}
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function findSection(key: Section["key"]) {
  return SECTIONS.find((s) => s.key === key)!;
}
