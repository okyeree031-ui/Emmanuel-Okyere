import type { ReactNode } from "react";

/** One stop of the dive: content sits in a side column so the 3D scene stays visible beside it. */
export function Section({
  id,
  side,
  children,
}: {
  id: string;
  side: "left" | "right";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative flex min-h-screen scroll-mt-0 items-end px-6 pt-[46vh] pb-24 md:items-center md:px-16 md:py-32 lg:px-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-[20vh] bottom-0 bg-linear-to-t from-background/90 via-background/75 to-transparent md:hidden" />
      <div
        className={`text-depth relative w-full md:max-w-[48%] xl:max-w-2xl ${side === "right" ? "md:ml-auto" : ""}`}
      >
        {children}
      </div>
    </section>
  );
}

export function Kicker({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.28em] text-accent uppercase">
      <span className="h-px w-8 bg-accent" />
      {n ? <span className="text-foreground/60">{n}</span> : null}
      {children}
    </p>
  );
}

export const cardClass =
  "rounded-2xl border border-foreground/15 bg-card/70 backdrop-blur-md [text-shadow:none]";

export const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60";

export const ghostButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/30 bg-background/30 px-7 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent";
