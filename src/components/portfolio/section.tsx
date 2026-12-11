import type { ReactNode } from "react";

type Tone = "light" | "soft" | "dark";

const TONES: Record<Tone, string> = {
  light: "bg-background text-foreground",
  soft: "bg-secondary text-foreground",
  dark: "bg-foreground text-background",
};

/** One full-width band of the page, with the brief's section padding and gutter. */
export function Section({
  id,
  tone = "light",
  children,
}: {
  id: string;
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`px-(--gutter) py-(--section) ${TONES[tone]}`}>
      <div className="mx-auto w-full max-w-[1440px]">{children}</div>
    </section>
  );
}

export function Kicker({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3">
      <span className="size-2 shrink-0 rounded-full bg-orange" aria-hidden="true" />
      {n ? <span className="font-condensed text-lg leading-none font-bold">{n}</span> : null}
      <span className="text-xs font-medium tracking-[0.14em] uppercase">{children}</span>
    </p>
  );
}

export const h2Class = "font-display text-title text-balance";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-medium tracking-tight transition-colors disabled:opacity-60";

export const primaryButton = `${buttonBase} bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground`;

export const ghostButton = `${buttonBase} border border-foreground/25 text-foreground hover:border-accent hover:bg-accent hover:text-accent-foreground`;

/** For dark bands. */
export const accentButton = `${buttonBase} bg-accent text-accent-foreground hover:bg-background hover:text-foreground`;
