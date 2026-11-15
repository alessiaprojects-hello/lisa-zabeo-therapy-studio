import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Monitor } from "lucide-react";

import heroImg from "@/assets/hero-studio.jpg";
import trevisoImg from "@/assets/studio-treviso.jpg";
import onlineImg from "@/assets/studio-online.jpg";
import { ButterflyMark } from "@/components/site/ButterflyMark";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { getSection } from "@/content/pages";
import { PRACTICE } from "@/content/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dott.ssa Lisa Zabeo · Psicologa e psicoterapeuta a Treviso" },
      {
        name: "description",
        content:
          "Psicologa e psicoterapeuta a Treviso e online. Percorsi per bambini, adolescenti, adulti e famiglie. Richiedi un primo colloquio.",
      },
      { property: "og:title", content: "Dott.ssa Lisa Zabeo · Psicologa e psicoterapeuta a Treviso" },
      {
        property: "og:description",
        content: "Uno spazio di ascolto per bambini, adolescenti, adulti e famiglie, in studio a Treviso e online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const STEPS = [
  { n: "01", title: "Ci sentiamo", text: "Mi scrivi o mi chiami: fissiamo insieme il primo colloquio." },
  { n: "02", title: "Ci conosciamo", text: "Un incontro per raccontarti e capire se posso esserti d'aiuto." },
  { n: "03", title: "Definiamo la rotta", text: "Concordiamo obiettivi, frequenza e modalità del percorso." },
  { n: "04", title: "Camminiamo insieme", text: "Incontri regolari, con verifiche periodiche di come stai." },
];

function Home() {
  const percorsi = getSection("percorsi");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-48 top-24 size-[34rem] blob bg-cream opacity-70" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-sage-soft" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-12">
          <div className="animate-rise">
            <p className="eyebrow">Psicologa e psicoterapeuta · Treviso</p>
            <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-[5.2rem]">
              Uno spazio sicuro per <span className="underline-warm italic">ritrovare</span> il tuo equilibrio
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Accompagno bambini, adolescenti, adulti e famiglie nei momenti di fatica e di cambiamento, con ascolto,
              rispetto e un metodo chiaro.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/primo-colloquio/richiedi">
                  Richiedi un primo colloquio <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="soft" size="lg">
                <Link to="/percorsi">Scopri i percorsi</Link>
              </Button>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-forest-deep">
              <li className="flex items-center gap-2"><MapPin className="size-4 text-terracotta" /> In studio a Treviso</li>
              <li className="flex items-center gap-2"><Monitor className="size-4 text-terracotta" /> Anche online</li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-lg animate-rise [animation-delay:180ms]">
            <div className="absolute -right-6 -top-6 size-32 rounded-full bg-peach/70" />
            <img
              src={heroImg}
              alt="Lo studio: due poltrone in lino chiaro, un tavolino in legno e piante, nella luce del pomeriggio"
              width={1536}
              height={1152}
              className="arch relative aspect-[4/5] w-full object-cover object-[28%_50%] shadow-float"
            />
            <div className="absolute -bottom-8 -left-4 flex items-center gap-4 rounded-3xl bg-card p-5 shadow-soft sm:-left-10">
              <span className="grid size-12 place-items-center rounded-full bg-forest text-cream">
                <ButterflyMark className="size-8" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight text-forest-deep">Primo colloquio</p>
                <p className="text-xs text-muted-foreground">conoscitivo, senza impegno</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center md:px-8">
        <Reveal>
          <ButterflyMark className="mx-auto size-14 text-terracotta" />
          <p className="mt-8 font-display text-3xl leading-snug text-forest-deep md:text-[2.6rem]">
            «Chiedere aiuto non è un segno di debolezza, ma un gesto di cura verso se stessi e verso chi ci sta
            accanto.»
          </p>
          <p className="mt-8 text-sm text-muted-foreground">
            {PRACTICE.name} — {PRACTICE.role}
          </p>
          <Link
            to="/come-lavoro/$slug"
            params={{ slug: "chi-sono" }}
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-terracotta-ink"
          >
            Chi sono <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>

      {/* Percorsi */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Percorsi</p>
            <h2 className="mt-4 max-w-xl text-4xl md:text-5xl">Un percorso per ogni fase della vita</h2>
          </div>
          <Link
            to="/percorsi"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-terracotta-ink"
          >
            Tutti i percorsi <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {percorsi.pages.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <Link to="/percorsi/$slug" params={{ slug: p.slug }} className="group block">
                <div className="arch relative overflow-hidden">
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-card text-forest-deep transition-all duration-500 group-hover:bg-peach">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-3xl">{p.menuLabel}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.short}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Come lavoro */}
      <section className="py-16">
        <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-none bg-forest px-5 py-20 md:rounded-[2.5rem] md:px-14">
          <ButterflyMark className="pointer-events-none absolute -bottom-20 -right-16 size-96 text-forest-deep/60" />
          <Reveal className="relative max-w-2xl">
            <p className="eyebrow text-peach">Come lavoro</p>
            <h2 className="mt-4 text-4xl text-cream md:text-5xl">Un percorso chiaro, costruito insieme</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 110} className="border-t border-cream/20 pt-6">
                <span className="font-display text-5xl text-peach">{s.n}</span>
                <h3 className="mt-4 text-2xl text-cream">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="relative mt-14">
            <Button asChild variant="cream" size="lg">
              <Link to="/come-lavoro">Scopri il mio approccio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gli studi */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <Reveal>
          <p className="eyebrow">Gli studi</p>
          <h2 className="mt-4 max-w-xl text-4xl md:text-5xl">In presenza o a distanza</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { slug: "treviso", img: trevisoImg, title: "Studio di Treviso", text: PRACTICE.address, icon: MapPin },
            { slug: "online", img: onlineImg, title: "Colloqui online", text: "In videochiamata, da dove ti trovi", icon: Monitor },
          ].map((s, i) => (
            <Reveal key={s.slug} delay={i * 120}>
              <Link
                to="/gli-studi/$slug"
                params={{ slug: s.slug }}
                className="group relative block overflow-hidden rounded-[2rem]"
              >
                <img
                  src={s.img}
                  alt=""
                  loading="lazy"
                  width={1280}
                  height={1024}
                  className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-3xl bg-card/95 p-5 backdrop-blur">
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-full bg-sage-soft text-forest">
                      <s.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-2xl">{s.title}</h3>
                      <p className="text-sm text-muted-foreground">{s.text}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-forest transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
