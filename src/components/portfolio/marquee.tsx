import { Pause, Play } from "lucide-react";
import { useState } from "react";

import { MARQUEE } from "@/data/portfolio";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MARQUEE.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 text-sm font-medium tracking-widest text-foreground uppercase md:px-9 md:text-base">
            {item}
          </span>
          <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Notes"
      className="relative flex items-center border-y border-foreground/15 bg-background/45 backdrop-blur-md"
    >
      <div className="min-w-0 flex-1 overflow-x-clip py-4">
        <div className="marquee-track flex w-max" data-paused={paused || undefined}>
          <Row />
          <Row hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play moving notes" : "Pause moving notes"}
        className="mr-4 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-foreground/30 bg-background/60 text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </section>
  );
}
