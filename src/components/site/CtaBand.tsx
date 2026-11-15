import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { ButterflyMark } from "./ButterflyMark";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { PRACTICE } from "@/content/contact";

export function CtaBand({
  title = "Quando vuoi, sono qui per ascoltarti",
  text = "Scrivimi per fissare un primo colloquio, in studio a Treviso oppure online. Ti risponderò il prima possibile.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <Reveal className="grain relative overflow-hidden rounded-[2.5rem] bg-peach px-8 py-16 md:px-16">
        <ButterflyMark className="pointer-events-none absolute -right-10 -top-10 size-72 animate-float-slow text-cream/60" />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-forest-deep">Primo colloquio</p>
          <h2 className="mt-4 text-4xl md:text-5xl">{title}</h2>
          <p className="mt-5 text-base text-forest-deep/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/primo-colloquio/richiedi">Richiedi un colloquio</Link>
            </Button>
            <Button asChild variant="cream" size="lg">
              <a href={PRACTICE.phoneHref}>
                <Phone /> {PRACTICE.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
