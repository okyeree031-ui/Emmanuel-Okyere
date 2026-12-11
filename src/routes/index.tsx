import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

import { scrollState, SECTION_COUNT } from "../components/ocean/scroll-state";

const OceanCanvas = lazy(() => import("../components/ocean/OceanCanvas"));

const TITLE = "Emmanuel Okyere — Visual Artist & 3D";
const DESCRIPTION =
  "A portfolio you dive through: scroll from the sunlit surface to the sea floor to meet Emmanuel Okyere and his work.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "hello@emmanuelokyere.com";
const MAX_DEPTH_M = 1200;

const STOPS = [
  { id: "surface", label: "Surface" },
  { id: "reef", label: "About" },
  { id: "school", label: "What I do" },
  { id: "wreck", label: "Work" },
  { id: "ascent", label: "Contact" },
] as const;

const SERVICES = [
  { name: "3D modelling & sculpting", note: "Creatures, objects and worlds built from the first rough form up." },
  { name: "Illustration", note: "Painted and drawn images with a strong sense of light." },
  { name: "Motion & animation", note: "Loops and short films where every movement has weight." },
  { name: "Interactive scenes", note: "Real-time 3D for the web, like the one you are scrolling through." },
];

const PROJECTS = [
  { name: "Tidewater", kind: "Series of six 3D seascapes", year: "2026" },
  { name: "Lantern", kind: "Animated short about a light in the deep", year: "2025" },
  { name: "Driftline", kind: "Illustrated prints of things the sea returns", year: "2025" },
];

function Section({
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
      className="relative flex min-h-screen items-end px-6 pt-28 pb-24 md:items-center md:px-16 md:py-28 lg:px-24"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-background/85 via-background/40 to-transparent md:hidden" />
      <div className={`text-depth relative w-full max-w-xl md:max-w-[46%] xl:max-w-xl ${side === "right" ? "md:ml-auto" : ""}`}>
        {children}
      </div>
    </section>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.28em] text-accent uppercase">
      <span className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

function Index() {
  const [active, setActive] = useState(0);
  const depthRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      scrollState.progress = p;
      setActive(Math.round(p * (SECTION_COUNT - 1)));
      if (depthRef.current) {
        depthRef.current.textContent = `${Math.round(p * MAX_DEPTH_M).toLocaleString("en-US")} m`;
      }
    };
    const onPointer = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="relative bg-ocean">
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <OceanCanvas />
        </Suspense>
      </ClientOnly>

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-16 lg:px-24">
        <a href="#surface" className="font-display text-2xl text-foreground">
          Emmanuel Okyere
        </a>
        <a
          href="#ascent"
          className="rounded-full border border-foreground/30 bg-background/30 px-5 py-2 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
        >
          Get in touch
        </a>
      </header>

      <nav
        aria-label="Sections"
        className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col gap-4 md:flex"
      >
        {STOPS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            aria-current={active === i ? "true" : undefined}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`text-xs tracking-widest uppercase transition-opacity ${
                active === i ? "text-accent opacity-100" : "text-foreground opacity-0 group-hover:opacity-80"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                active === i ? "size-3 bg-accent shadow-glow" : "size-2 bg-foreground/40 group-hover:bg-foreground"
              }`}
            />
          </a>
        ))}
      </nav>

      <div className="fixed bottom-5 left-6 z-30 text-xs tracking-[0.2em] text-foreground/70 uppercase md:left-16 lg:left-24">
        Depth{" "}
        <span ref={depthRef} className="ml-2 font-semibold text-foreground tabular-nums">
          0 m
        </span>
      </div>

      <main className="relative z-10">
        <Section id="surface" side="left">
          <Kicker>Portfolio · 2026</Kicker>
          <h1 className="font-display text-6xl leading-[0.95] text-foreground sm:text-7xl lg:text-8xl">
            Emmanuel
            <br />
            <em className="text-primary">Okyere</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-foreground/85">
            Visual artist working in 3D, illustration and motion. Take a breath and dive in.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#reef"
              className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Start the dive
            </a>
            <span className="text-sm text-foreground/70">or scroll to descend ↓</span>
          </div>
        </Section>

        <Section id="reef" side="right">
          <Kicker>About</Kicker>
          <h2 className="font-display text-5xl leading-tight text-foreground lg:text-6xl">
            Rooted in craft, open to the current.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            I make images and worlds that feel alive: sculpted in 3D, painted with light, and set
            gently in motion. Like a reef, good work grows slowly, one careful layer at a time.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-foreground/85">
            I care about colour, atmosphere and the details people feel before they notice them.
          </p>
        </Section>

        <Section id="school" side="left">
          <Kicker>What I do</Kicker>
          <h2 className="font-display text-5xl leading-tight text-foreground lg:text-6xl">
            Many small things, moving as one.
          </h2>
          <ul className="mt-8 divide-y divide-foreground/15 border-y border-foreground/15">
            {SERVICES.map((s) => (
              <li key={s.name} className="py-4">
                <p className="text-lg font-semibold text-foreground">{s.name}</p>
                <p className="mt-1 text-foreground/75">{s.note}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="wreck" side="right">
          <Kicker>Selected work</Kicker>
          <h2 className="font-display text-5xl leading-tight text-foreground lg:text-6xl">
            Things worth salvaging.
          </h2>
          <ul className="mt-8 space-y-3">
            {PROJECTS.map((p) => (
              <li
                key={p.name}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 rounded-2xl border border-foreground/15 bg-card/50 px-5 py-4 backdrop-blur-md"
              >
                <div className="min-w-0">
                  <p className="font-display text-2xl text-foreground">{p.name}</p>
                  <p className="mt-1 text-sm text-foreground/75">{p.kind}</p>
                </div>
                <span className="shrink-0 text-sm text-accent tabular-nums">{p.year}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="ascent" side="left">
          <Kicker>Contact</Kicker>
          <h2 className="font-display text-5xl leading-tight text-foreground lg:text-7xl">
            Let&rsquo;s come up <em className="text-primary">for air.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/85">
            Have a commission or collaboration in mind, or just want to say hello? Send a message and I&rsquo;ll get
            back to you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              {EMAIL}
            </a>
            <a href="#surface" className="text-sm text-foreground/80 underline-offset-4 hover:text-accent hover:underline">
              Back to the surface ↑
            </a>
          </div>
        </Section>
      </main>
    </div>
  );
}
