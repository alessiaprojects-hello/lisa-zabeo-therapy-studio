/** Practice contact details — single source of truth for header, footer and forms. */
export const PRACTICE = {
  name: "Dott.ssa Lisa Zabeo",
  role: "Psicologa e psicoterapeuta",
  registry: "iscritta all'Ordine degli Psicologi del Veneto n. 12137",
  city: "Treviso",
  address: "Via Galleria Rialto 13, Treviso",
  phoneDisplay: "+39 377 395 6609",
  phoneHref: "tel:393773956609",
  whatsappNumber: "393773956609",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Buongiorno, ho visitato il sito e vorrei richiedere un primo colloquio.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${PRACTICE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  PRACTICE.address,
)}`;

export type RequestForm = {
  name: string;
  forWhom: string;
  mode: string;
  message: string;
};

/** Composes the WhatsApp message sent from the "Richiedi un colloquio" form. */
export function composeRequestMessage(form: RequestForm): string {
  const lines = [DEFAULT_WHATSAPP_MESSAGE, "", `Nome: ${form.name.trim()}`];
  if (form.forWhom) lines.push(`Per: ${form.forWhom}`);
  if (form.mode) lines.push(`Preferenza: ${form.mode}`);
  if (form.message.trim()) lines.push("", form.message.trim());
  return lines.join("\n");
}
