import { Link } from "@tanstack/react-router";
import { ButterflyMark } from "./ButterflyMark";
import { cn } from "@/lib/utils";

export function Brand({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      to="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label="Dott.ssa Lisa Zabeo — torna alla home"
    >
      <span
        className={cn(
          "grid size-11 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-6",
          inverted ? "bg-cream text-forest" : "bg-forest text-cream",
        )}
      >
        <ButterflyMark className="size-8" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl tracking-wide",
            inverted ? "text-cream" : "text-forest-deep",
          )}
        >
          Lisa Zabeo
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium uppercase tracking-[0.2em]",
            inverted ? "text-sage-soft" : "text-muted-foreground",
          )}
        >
          Psicologa · Psicoterapeuta
        </span>
      </span>
    </Link>
  );
}
