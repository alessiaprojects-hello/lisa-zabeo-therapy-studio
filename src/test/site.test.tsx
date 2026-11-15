import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { NAV } from "@/components/site/nav";
import { buildWhatsAppUrl, composeRequestMessage } from "@/content/contact";

describe("Contatti", () => {
  it("il link WhatsApp predefinito coincide con quello fornito", () => {
    expect(buildWhatsAppUrl()).toBe(
      "https://wa.me/393773956609?text=Buongiorno%2C%20ho%20visitato%20il%20sito%20e%20vorrei%20richiedere%20un%20primo%20colloquio.",
    );
  });

  it("il modulo compone il messaggio con nome, destinatario e modalità", () => {
    const msg = composeRequestMessage({ name: " Anna ", forWhom: "La famiglia", mode: "Online", message: "" });
    expect(msg).toContain("Nome: Anna");
    expect(msg).toContain("Per: La famiglia");
    expect(msg).toContain("Preferenza: Online");
  });
});

describe("Menu", () => {
  it("ha le quattro voci nell'ordine richiesto", () => {
    expect(NAV.map((n) => n.label)).toEqual(["Gli studi", "Percorsi", "Come lavoro", "Primo colloquio"]);
  });

  it("Percorsi mostra Bambini, Adolescenti, Adulti, Famiglie", () => {
    const percorsi = NAV.find((n) => n.key === "percorsi")!;
    expect(percorsi.children.map((c) => c.label)).toEqual(["Bambini", "Adolescenti", "Adulti", "Famiglie"]);
  });

  it("ogni voce del menu porta a una pagina esistente", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const hrefs = NAV.flatMap((n) => [
      n.to,
      ...n.children.map((c) => (c.kind === "sub" ? c.to.replace("$slug", c.slug) : c.to)),
    ]);
    for (const href of hrefs) {
      const routeId = router.matchRoutes(href).at(-1)?.routeId;
      expect(routeId, href).not.toBe("__root__");
    }
  });
});
