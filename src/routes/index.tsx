import { createFileRoute } from "@tanstack/react-router";
import type Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

import { ContactPanel, type BriefPreset } from "../components/portfolio/contact-panel";
import { Intro } from "../components/portfolio/intro";
import { Marquee } from "../components/portfolio/marquee";
import { primaryButton } from "../components/portfolio/section";
import {
  AboutSection,
  ContactSection,
  Hero,
  PriceSection,
  ProjectsSection,
  ServicesSection,
} from "../components/portfolio/sections";
import { MenuPanel } from "../components/portfolio/site-panel";
import { FILTERS, type Filter } from "../data/portfolio";
import { useScrollReveal } from "../hooks/use-scroll-reveal";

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

function Index() {
  const { cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: Filter = FILTERS.find((f) => f === cat) ?? "All";

  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [preset, setPreset] = useState<BriefPreset>({ interest: "", budget: "", nonce: 0 });
  useScrollReveal("main > section[id]:not(#top)");
  const lenisRef = useRef<Lenis | null>(null);
  const pendingTarget = useRef<string | null>(null);

  // Smooth scroll, skipped for visitors who prefer reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let lenis: Lenis | null = null;
    void import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({ autoRaf: true, anchors: true });
      lenisRef.current = lenis;
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // The page holds still behind an open panel; a menu link scrolls once the panel closes.
  const panelOpen = menuOpen || contactOpen;
  useEffect(() => {
    const lenis = lenisRef.current;
    if (panelOpen) {
      lenis?.stop();
      return;
    }
    lenis?.start();
    const id = pendingTarget.current;
    pendingTarget.current = null;
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
  }, [panelOpen]);

  const openContact = () => {
    setMenuOpen(false);
    setContactOpen(true);
  };

  const applyBrief = (next: { interest?: string; budget?: string }) => {
    setPreset((current) => ({
      interest: next.interest ?? current.interest,
      budget: next.budget ?? current.budget,
      nonce: current.nonce + 1,
    }));
    openContact();
  };

  return (
    <div className="bg-background">
      <Intro />
      <header className="fixed inset-x-0 top-0 z-30 border-b border-border bg-background/85 px-(--gutter) backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4">
          <a href="#top" className="font-display text-[clamp(18px,5.6vw,24px)] tracking-tight whitespace-nowrap">
            Emmanuel Okyere
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openContact}
              className={`${primaryButton} min-h-11 px-5 max-sm:hidden`}
            >
              Start a brief
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-ivory px-5 text-sm font-medium transition-colors hover:bg-accent"
            >
              Menu
              <span className="flex flex-col gap-1.5" aria-hidden="true">
                <span className="block h-px w-5 bg-foreground" />
                <span className="block h-px w-5 bg-foreground" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <Hero onBrief={openContact} />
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
        <ContactSection onBrief={openContact} />
      </main>

      <MenuPanel
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onGo={(id) => {
          pendingTarget.current = id;
          setMenuOpen(false);
        }}
        onBrief={openContact}
      />
      <ContactPanel open={contactOpen} onOpenChange={setContactOpen} preset={preset} />
    </div>
  );
}
