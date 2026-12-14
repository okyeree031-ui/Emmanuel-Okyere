import { ArrowRight, AudioLines, Megaphone, Mail, Palette, Pause, Play, Search, Sparkle, Target, Video } from "lucide-react";
import { useState, type CSSProperties } from "react";

import portrait from "@/assets/emmanuel-portrait.webp.asset.json";
import { CONTACT, PROJECTS } from "@/data/portfolio";
import { ghostButton, primaryButton } from "./section";

const slides = PROJECTS.find((p) => p.id === "wonderbuild")?.slides ?? [];

type OrbitItem =
  | { kind: "label"; title: string; note: string; icon: typeof Megaphone; tone: string }
  | { kind: "image"; src: string };

const labels: OrbitItem[] = [
  { kind: "label", title: "Social", note: "Calendars and captions.", icon: Megaphone, tone: "bg-pink" },
  { kind: "label", title: "Design", note: "Flyers, posters, kits.", icon: Palette, tone: "bg-accent" },
  { kind: "label", title: "Strategy", note: "A plan with numbers.", icon: Target, tone: "bg-orange" },
  { kind: "label", title: "Search", note: "Pages worth writing.", icon: Search, tone: "bg-accent" },
  { kind: "label", title: "Email", note: "One ask per send.", icon: Mail, tone: "bg-pink" },
  { kind: "label", title: "Video", note: "Cuts for Reels.", icon: Video, tone: "bg-orange" },
];

// Eight places on the ring: six services, with two slides from real work between them.
const ORBIT: OrbitItem[] = [
  labels[0],
  labels[1],
  slides[0] ? { kind: "image" as const, src: slides[0].src } : labels[2],
  labels[2],
  labels[3],
  labels[4],
  slides[2] ? { kind: "image" as const, src: slides[2].src } : labels[5],
  labels[5],
].filter((item): item is OrbitItem => item !== undefined);

const BADGE_TEXT = "DIGITAL MARKETER • GRAPHIC DESIGNER • ACCRA — ";

export function Hero({ onBrief }: { onBrief: () => void }) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="top"
      data-motion={paused ? "paused" : "running"}
      className="relative isolate overflow-hidden px-(--gutter) pt-28 md:pt-36"
    >
      <div className="relative mx-auto w-full max-w-[1440px]">
        {/* Turning badge, top right */}
        <div className="pointer-events-none absolute top-6 right-2 hidden size-28 lg:block xl:right-10" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="badge-spin size-full">
            <defs>
              <path id="hero-badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text className="fill-foreground text-[10.5px] tracking-[0.22em]">
              <textPath href="#hero-badge-circle">{BADGE_TEXT}</textPath>
            </text>
          </svg>
          <Sparkle className="absolute inset-0 m-auto size-7 fill-foreground" />
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-display text-hero text-balance">
            Hi, I&rsquo;m
            <br />
            <em>Emmanuel</em>
            <span className="text-orange">.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-lg text-muted-foreground md:text-xl">
            Campaigns, graphics, and the reporting behind them — for brands that want to be found,
            not just posted.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className={`${primaryButton} shadow-lg`}>
              View projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onBrief} className={`${ghostButton} bg-card`}>
              Start a brief
            </button>
          </div>
        </div>

        {/* Floating glass cards, wide screens only */}
        <div className="pointer-events-none absolute top-[38%] left-0 hidden w-60 xl:block" aria-hidden="true">
          <span className="absolute -top-6 -left-6 size-40 rounded-full bg-accent/70 blur-2xl" />
          <div className="glass3d -rotate-6 rounded-3xl p-7">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-card">
              <AudioLines className="size-5" />
            </span>
            <p className="mt-5 text-xl leading-tight tracking-tight">Turn posts into inquiries.</p>
            <p className="mt-2 text-sm text-foreground/70">Plan, make, and read the numbers.</p>
          </div>
          <span className="absolute top-full left-1/2 h-40 w-48 rounded-bl-full border-b border-l border-foreground/20" />
        </div>
        <div className="pointer-events-none absolute top-[52%] right-0 hidden w-60 xl:block" aria-hidden="true">
          <span className="absolute -right-6 -bottom-6 size-40 rounded-full bg-pink/70 blur-2xl" />
          <div className="glass3d rotate-6 rounded-3xl p-7">
            <span className="inline-flex h-10 items-center rounded-full bg-card px-4 text-sm">Since 2020</span>
            <p className="mt-5 text-xl leading-tight tracking-tight">Design for screen and print.</p>
            <p className="mt-2 text-sm text-foreground/70">Canva, Photoshop, Illustrator.</p>
          </div>
          <span className="absolute top-full right-1/2 h-32 w-44 rounded-br-full border-r border-b border-foreground/20" />
        </div>

        {/* Orbit of cards around the centre piece */}
        <div className="orbit-scene relative mx-auto mt-10 h-[300px] max-w-4xl sm:h-[380px] md:mt-6 md:h-[480px]">
          <div className="orbit-stage absolute inset-0">
            <div
              className="absolute bottom-0 left-1/2 flex h-[88%] w-[clamp(150px,24vw,300px)] items-end justify-center overflow-hidden rounded-t-full bg-accent"
              style={{ transform: "translateX(-50%) translateZ(0)" }}
            >
              <img
                src={portrait.url}
                alt="Portrait of Emmanuel Okyere"
                width={720}
                height={960}
                fetchPriority="high"
                className="max-h-[94%] w-full object-contain object-bottom"
              />
            </div>
            <div className="orbit-tilt absolute top-[76%] md:top-[66%] left-1/2 size-0" aria-hidden="true">
              <div className="orbit-ring absolute top-0 left-0 size-0">
                {ORBIT.map((item, index) => (
                  <div key={index} className="orbit-card" style={{ "--i": index } as CSSProperties}>
                    <div className="orbit-face overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-xl">
                      {item.kind === "image" ? (
                        <img src={item.src} alt="" width={1600} height={900} className="size-full object-cover" />
                      ) : (
                        <div className="flex size-full items-center gap-3 px-[9%]">
                          <span
                            className={`inline-flex size-[clamp(26px,3.4vw,44px)] shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                          >
                            <item.icon className="size-1/2" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[clamp(13px,1.7vw,22px)] leading-tight tracking-tight">
                              {item.title}
                            </span>
                            <span className="hidden text-[clamp(9px,0.9vw,12px)] leading-tight text-muted-foreground sm:block">
                              {item.note}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="orbit-face orbit-face-back rounded-2xl border border-foreground/10 bg-secondary" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom corners */}
        <div className="absolute bottom-6 left-0 hidden max-w-56 text-sm text-muted-foreground lg:block">
          <span className="mb-3 block h-px w-10 bg-foreground/30" aria-hidden="true" />
          Accra · Open for briefs.
          <br />
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline underline-offset-4 hover:text-orange"
          >
            View my CV (PDF)
          </a>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full bg-ivory px-4 text-sm transition-colors hover:bg-accent lg:absolute lg:right-0 lg:bottom-6 lg:mt-0"
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>

      <p className="py-5 text-center text-sm text-muted-foreground lg:hidden">
        Accra · Open for briefs ·{" "}
        <a href={CONTACT.cv} target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
          View my CV (PDF)
        </a>
      </p>
    </section>
  );
}
