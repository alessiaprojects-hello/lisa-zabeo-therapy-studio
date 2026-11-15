import { Link } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle } from "lucide-react";

import { Brand } from "./Brand";
import { NAV } from "./nav";
import { MAPS_URL, PRACTICE, buildWhatsAppUrl } from "@/content/contact";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-deep text-cream">
      <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] blob bg-forest opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Brand inverted />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/80">
              <strong className="font-semibold text-cream">{PRACTICE.name}</strong> — {PRACTICE.role},{" "}
              {PRACTICE.registry}.
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-peach">Studio</h2>
            <p className="mt-4 font-display text-2xl text-cream">{PRACTICE.city}</p>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-cream/85 hover:text-peach">
                  <MapPin className="mt-0.5 size-4 shrink-0" /> {PRACTICE.address}
                </a>
              </li>
              <li>
                <a href={PRACTICE.phoneHref} className="flex items-center gap-3 text-cream/85 hover:text-peach">
                  <Phone className="size-4 shrink-0" /> {PRACTICE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cream/85 hover:text-peach">
                  <MessageCircle className="size-4 shrink-0" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Mappa del sito" className="grid grid-cols-2 gap-6">
            {NAV.map((item) => (
              <div key={item.key}>
                <Link to={item.to} className="eyebrow text-peach hover:text-cream">
                  {item.label}
                </Link>
                <ul className="mt-3 grid gap-1.5 text-sm">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      {c.kind === "sub" ? (
                        <Link to={c.to} params={{ slug: c.slug }} className="text-cream/75 hover:text-cream">
                          {c.label}
                        </Link>
                      ) : (
                        <Link to={c.to} className="text-cream/75 hover:text-cream">
                          {c.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 border-t border-cream/15 pt-6 text-xs leading-relaxed text-cream/60 md:flex md:items-center md:justify-between md:gap-8">
          <p className="max-w-3xl">
            Le informazioni di questo sito hanno carattere divulgativo e non sostituiscono un colloquio con la
            professionista.
          </p>
          <p className="mt-3 shrink-0 md:mt-0">© {new Date().getFullYear()} {PRACTICE.name}</p>
        </div>
      </div>
    </footer>
  );
}
