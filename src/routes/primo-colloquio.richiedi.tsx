import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone, MapPin, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MAPS_URL,
  PRACTICE,
  buildWhatsAppUrl,
  composeRequestMessage,
  type RequestForm,
} from "@/content/contact";
import { getSection } from "@/content/pages";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/primo-colloquio/richiedi")({
  head: () =>
    pageHead(
      "Richiedi un primo colloquio",
      "Richiedi un primo colloquio con la Dott.ssa Lisa Zabeo a Treviso o online, via WhatsApp o telefono.",
    ),
  component: RequestPage,
});

const FOR_WHOM = ["Me stesso/a", "Mio figlio/a (bambino)", "Mio figlio/a (adolescente)", "La coppia", "La famiglia"];
const MODES = ["In studio a Treviso", "Online", "Indifferente"];

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-all duration-300",
        selected
          ? "border-forest bg-forest text-primary-foreground"
          : "border-border bg-card text-forest-deep hover:border-forest/50",
      )}
    >
      {children}
    </button>
  );
}

function RequestPage() {
  const section = getSection("primo-colloquio");
  const [form, setForm] = useState<RequestForm>({ name: "", forWhom: "", mode: "", message: "" });
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof RequestForm>(key: K, value: RequestForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setError("Inserisci il tuo nome, così saprò come chiamarti.");
      return;
    }
    setError(null);
    window.open(buildWhatsAppUrl(composeRequestMessage(form)), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow="Primo colloquio · Richiesta"
        title="Richiedi un primo colloquio"
        lead="Compila i campi qui sotto: si aprirà WhatsApp con un messaggio già pronto, che potrai rivedere prima di inviarlo. Preferisci parlare a voce? Puoi anche chiamarmi."
        crumbs={[{ label: section.label, to: section.path }, { label: "Richiedi un colloquio" }]}
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-[2rem] border border-border/70 bg-card p-8 md:p-10">
            <form onSubmit={onSubmit} noValidate className="grid gap-8">
              <div className="grid gap-2">
                <Label htmlFor="name" className="eyebrow">Come ti chiami?</Label>
                <Input
                  id="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Nome e cognome"
                  aria-invalid={!!error}
                  aria-describedby={error ? "name-error" : undefined}
                  className="h-12 rounded-2xl bg-background px-4 text-base"
                />
                {error && (
                  <p id="name-error" className="text-sm text-destructive">{error}</p>
                )}
              </div>

              <fieldset className="grid gap-3">
                <legend className="eyebrow mb-3">Per chi è il colloquio?</legend>
                <div className="flex flex-wrap gap-2">
                  {FOR_WHOM.map((o) => (
                    <Chip key={o} selected={form.forWhom === o} onClick={() => update("forWhom", form.forWhom === o ? "" : o)}>
                      {o}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset className="grid gap-3">
                <legend className="eyebrow mb-3">Dove preferisci incontrarci?</legend>
                <div className="flex flex-wrap gap-2">
                  {MODES.map((o) => (
                    <Chip key={o} selected={form.mode === o} onClick={() => update("mode", form.mode === o ? "" : o)}>
                      {o}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-2">
                <Label htmlFor="message" className="eyebrow">Vuoi aggiungere qualcosa? (facoltativo)</Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Ad esempio i giorni o gli orari in cui sei più disponibile"
                  className="rounded-2xl bg-background px-4 py-3 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Non è necessario raccontare qui i motivi della richiesta: ne parleremo con calma durante il colloquio.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Button type="submit" variant="hero" size="lg">
                  <MessageCircle /> Continua su WhatsApp
                </Button>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-4 text-forest" /> Il sito non salva i dati che inserisci.
                </p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={120} className="grain relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-forest p-8 text-cream md:p-10">
            <h2 className="text-3xl text-cream">Altri modi per contattarmi</h2>
            <a href={PRACTICE.phoneHref} className="group flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-cream/10 transition-colors group-hover:bg-peach group-hover:text-forest-deep">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-sage-soft">Telefono</span>
                <span className="text-lg">{PRACTICE.phoneDisplay}</span>
              </span>
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-cream/10 transition-colors group-hover:bg-peach group-hover:text-forest-deep">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-sage-soft">WhatsApp</span>
                <span className="text-lg">Scrivimi direttamente</span>
              </span>
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-cream/10 transition-colors group-hover:bg-peach group-hover:text-forest-deep">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-sage-soft">Studio</span>
                <span className="text-lg">{PRACTICE.address}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
