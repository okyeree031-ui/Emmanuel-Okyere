import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { scrollState, SECTION_COUNT } from "../components/ocean/scroll-state";
import { ContactSection, type BriefPreset } from "../components/portfolio/contact-section";
import { Marquee } from "../components/portfolio/marquee";
import { ghostButton, Kicker, primaryButton, Section } from "../components/portfolio/section";
import {
  AboutSection,
  PriceSection,
  ProjectsSection,
  ServicesSection,
} from "../components/portfolio/sections";
import { FILTERS, type Filter } from "../data/portfolio";

const OceanCanvas = lazy(() => import("../components/ocean/OceanCanvas"));

const TITLE = "Emmanuel Okyere — Digital Marketer & Graphic Designer, Accra";
const DESCRIPTION =
  "Emmanuel Okyere builds social campaigns, brand graphics, and content plans for brands in Accra and beyond.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    const cat = search["cat"];
    return typeof cat === "string" ? { cat } : {};
  },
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

const MAX_DEPTH_M = 1200;

// One entry per 3D scene, in scroll order.
const STOPS = [
  { id: "top", label: "Surface" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "price", label: "Price" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Which scene the camera is at, as a fraction: it holds on a scene while its section fills
 * the screen and glides to the next one in between, however tall each section is.
 */
function sceneIndexAt(scrollY: number, viewportHeight: number, sections: (HTMLElement | null)[]) {
  let index = 0;
  for (let i = 0; i < sections.length; i++) {
    const el = sections[i];
    if (!el) continue;
    const top = el.getBoundingClientRect().top + scrollY;
    if (scrollY < top) break;
    const hold = Math.max(top, top + el.offsetHeight - viewportHeight);
    index = i;
    if (scrollY <= hold) break;
    const next = sections[i + 1];
    if (!next) break;
    const nextTop = next.getBoundingClientRect().top + scrollY;
    if (scrollY < nextTop) {
      index = i + (scrollY - hold) / Math.max(nextTop - hold, 1);
      break;
    }
  }
  return index;
}

function Index() {
  const { cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: Filter = FILTERS.find((f) => f === cat) ?? "All";

  const [active, setActive] = useState(0);
  const [preset, setPreset] = useState<BriefPreset>({ interest: "", budget: "", nonce: 0 });
  const depthRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = STOPS.map((s) => document.getElementById(s.id));
    const onScroll = () => {
      const index = sceneIndexAt(window.scrollY, window.innerHeight, sections);
      const p = index / (SECTION_COUNT - 1);
      scrollState.progress = p;
      setActive(Math.round(index));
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

  const applyBrief = (next: { interest?: string; budget?: string }) => {
    setPreset((current) => ({
      interest: next.interest ?? current.interest,
      budget: next.budget ?? current.budget,
      nonce: current.nonce + 1,
    }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative bg-ocean">
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <OceanCanvas />
        </Suspense>
      </ClientOnly>

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-16 lg:px-24">
        <a href="#top" className="font-display text-2xl text-foreground">
          Emmanuel Okyere
        </a>
        <a
          href="#contact"
          className="rounded-full border border-foreground/30 bg-background/30 px-5 py-2 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
        >
          Start a brief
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

      <div className="fixed bottom-5 left-6 z-30 hidden text-xs tracking-[0.2em] text-foreground/70 uppercase md:left-16 md:block lg:left-24">
        Depth{" "}
        <span ref={depthRef} className="ml-2 font-semibold text-foreground tabular-nums">
          0 m
        </span>
      </div>

      <main className="relative z-10">
        <Section id="top" side="left">
          <Kicker>Digital marketer · Graphic designer · Accra</Kicker>
          <h1 className="font-display text-6xl leading-[0.95] text-foreground sm:text-7xl lg:text-8xl">
            Hi, I&rsquo;m
            <br />
            <em className="text-primary">Emmanuel</em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-foreground/85">
            Campaigns, graphics, and the reporting behind them — for brands that want to be found,
            not just posted.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className={primaryButton}>
              View projects
            </a>
            <a href="#contact" className={ghostButton}>
              Start a brief
            </a>
          </div>
          <p className="mt-8 text-sm tracking-widest text-foreground/70 uppercase">
            Accra · Open for briefs · Scroll to dive ↓
          </p>
        </Section>

        <Marquee />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection
          filter={filter}
          onFilter={(f) =>
            void navigate({
              to: ".",
              search: f === "All" ? {} : { cat: f },
              replace: true,
              resetScroll: false,
            })
          }
          onBrief={(interest) => applyBrief({ interest })}
        />
        <PriceSection onBudget={(budget) => applyBrief({ budget })} />
        <ContactSection preset={preset} />
      </main>
    </div>
  );
}
