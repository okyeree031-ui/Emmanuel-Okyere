import { Pause, Play } from "lucide-react";
import { useState } from "react";

import { MARQUEE } from "@/data/portfolio";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MARQUEE.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 font-condensed text-2xl font-medium tracking-wide uppercase md:px-9 md:text-3xl">
            {item}
          </span>
          <span className="size-2 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Notes" className="relative flex items-center bg-accent text-accent-foreground">
      <div className="min-w-0 flex-1 overflow-x-clip py-5">
        <div className="marquee-track flex w-max" data-paused={paused || undefined}>
          <Row />
          <Row hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play moving notes" : "Pause moving notes"}
        className="mr-4 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-background hover:text-foreground"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </section>
  );
}
