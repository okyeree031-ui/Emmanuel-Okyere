import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";

import {
  CONTACT,
  FILTERS,
  PROJECTS,
  SERVICES,
  STATS,
  STEPS,
  TIERS,
  type Filter,
} from "@/data/portfolio";
import { accentButton, ghostButton, h2Class, Kicker, primaryButton, Section } from "./section";

const STAT_TONES = ["bg-accent", "bg-orange", "bg-pink"] as const;

export function Hero({ onBrief }: { onBrief: () => void }) {
  return (
    <section id="top" className="px-(--gutter) pt-32 pb-(--section) md:pt-44">
      <div className="mx-auto w-full max-w-[1440px]">
        <Kicker>Digital marketer · Graphic designer · Accra</Kicker>
        <h1 className="font-display text-hero">
          Hi, I&rsquo;m
          <br />
          <em>Emmanuel</em>
          <span className="text-orange">.</span>
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="max-w-xl text-xl text-foreground/80">
              Campaigns, graphics, and the reporting behind them — for brands that want to be
              found, not just posted.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className={primaryButton}>
                View projects
              </a>
              <button type="button" onClick={onBrief} className={ghostButton}>
                Start a brief
              </button>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Accra · Open for briefs ·{" "}
              <a
                href={CONTACT.cv}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline underline-offset-4 hover:text-orange"
              >
                View my CV (PDF)
              </a>
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-3">
            {STATS.map((stat, index) => (
              <div
                key={stat.value}
                className={`flex min-h-44 flex-col justify-between rounded-xl p-5 text-foreground ${STAT_TONES[index % STAT_TONES.length] ?? "bg-accent"}`}
              >
                <dt className="font-condensed text-5xl leading-none font-bold uppercase">
                  {stat.value}
                </dt>
                <dd className="mt-6 text-sm leading-snug">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Kicker n="01">About</Kicker>
          <h2 className={h2Class}>
            I make marketing feel <em>specific.</em>
          </h2>
        </div>
        <div className="space-y-5 text-lg text-foreground/80 lg:col-span-5 lg:col-start-8 lg:pt-12">
          <p>
            I am a digital marketer and graphic designer in Accra. I have designed flyers,
            posters, banners, and business cards for clients as a freelancer since 2020, and I
            am now training in digital marketing through Generation Ghana while studying
            Information Technology at KNUST. I came up through hardware and
            networking, so I treat a campaign like a system: it has to be diagnosable, not just
            decorated.
          </p>
          <p>
            The work is social, search, email, ads, and the graphics that carry them. Canva,
            Photoshop, and Illustrator for the picture. CapCut and VN for the cut. Analytics for the part where we stop
            guessing.
          </p>
          <p>
            Before the bootcamp I supported property-rate clients at KEEA Municipal Assembly and
            worked as a field enumerator with the Ghana National Household Registry and Esoko. I
            am comfortable talking to people, then turning that into a clear next step.
          </p>
        </div>
      </div>

      <ol className="mt-20 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.n} className="border-t border-foreground/15 pt-5">
            <p className="font-condensed text-7xl leading-none font-bold">{step.n}</p>
            <h3 className="mt-5 text-xl font-medium tracking-tight">{step.title}</h3>
            <p className="mt-2 text-muted-foreground">{step.copy}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ServicesSection() {
  return (
    <Section id="services" tone="dark">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Kicker n="02">Services</Kicker>
          <h2 className={h2Class}>What I do</h2>
        </div>
        <p className="text-lg opacity-80 lg:col-span-5 lg:col-start-8">
          Marketing is the plan. Design is how it shows up. I do both, and I can explain the
          numbers after.
        </p>
      </div>

      <ul className="mt-16 border-b border-background/20">
        {SERVICES.map((service, index) => (
          <li
            key={service.title}
            className="-mx-3 grid gap-x-8 gap-y-3 rounded-md border-t border-background/20 px-3 py-7 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground md:grid-cols-12 md:items-baseline"
          >
            <span className="font-condensed text-2xl leading-none font-bold md:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-4xl leading-none tracking-tight md:col-span-5 lg:text-5xl">
              {service.title}
            </h3>
            <div className="md:col-span-6">
              <p className="text-lg">{service.copy}</p>
              <p className="mt-1 opacity-70">{service.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ProjectsSection({
  filter,
  onFilter,
  onBrief,
}: {
  filter: Filter;
  onFilter: (filter: Filter) => void;
  onBrief: (interest: string) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <Section id="projects">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Kicker n="03">Projects</Kicker>
          <h2 className={h2Class}>
            Selected <em>work.</em>
          </h2>
        </div>
        <p className="text-lg text-foreground/80 lg:col-span-5 lg:col-start-8">
          Systems, kits, and plans. Each one started as a commercial problem, not a pretty
          picture.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => onFilter(f)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/25 text-foreground hover:border-accent hover:bg-accent"
              }`}
            >
              {f}
              <span className="tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 border-b border-foreground/15">
        {shown.map((p) => {
          const expanded = open === p.id;
          return (
            <li key={p.id} className="border-t border-foreground/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`project-${p.id}`}
                  onClick={() => setOpen(expanded ? null : p.id)}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 text-left md:py-8"
                >
                  <span className="grid min-w-0 gap-2 md:grid-cols-12 md:items-baseline md:gap-8">
                    <span className="font-display text-4xl leading-none tracking-tight md:col-span-7 lg:text-6xl">
                      {p.title}
                    </span>
                    <span className="text-sm text-muted-foreground md:col-span-5">
                      {p.client} · {p.category} · {p.year}
                    </span>
                  </span>
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory transition-colors group-hover:bg-accent">
                    <Plus
                      className={`size-5 transition-transform ${expanded ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </h3>
              {expanded ? (
                <div id={`project-${p.id}`} className="grid gap-8 pb-10 md:grid-cols-12">
                  {p.slides ? (
                    <ul className="grid gap-3 sm:grid-cols-3 md:col-span-12">
                      {p.slides.map((slide) => (
                        <li key={slide.src} className="overflow-hidden rounded-xl border border-foreground/15">
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            width={1600}
                            height={900}
                            loading="lazy"
                            className="aspect-video w-full object-cover"
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="text-xl text-foreground/85 md:col-span-6">{p.summary}</p>
                  <div className="md:col-span-5 md:col-start-8">
                    <dl className="space-y-4">
                      <div>
                        <dt className="text-sm font-medium">My part</dt>
                        <dd className="mt-1 text-muted-foreground">{p.role}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Result</dt>
                        <dd className="mt-1 text-muted-foreground">{p.outcome}</dd>
                      </div>
                    </dl>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.deliverables.map((d) => (
                        <li key={d} className="rounded-full bg-ivory px-3 py-1 text-xs font-medium">
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => onBrief(p.interest)} className={primaryButton}>
                        Start a brief like this
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                      {p.deck ? (
                        <a href={p.deck.href} target="_blank" rel="noreferrer" className={ghostButton}>
                          {p.deck.label}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function PriceSection({ onBudget }: { onBudget: (budget: string) => void }) {
  return (
    <Section id="price" tone="soft">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Kicker n="04">Price</Kicker>
          <h2 className={h2Class}>
            Starting points <em>in cedis.</em>
          </h2>
        </div>
        <p className="text-lg text-foreground/80 lg:col-span-5 lg:col-start-8">
          Floors for a single brand. Scope, rush, and ad spend sit on top. A first call is free.
        </p>
      </div>

      <ul className="mt-16 grid gap-4 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <li
            key={tier.name}
            className={`flex flex-col rounded-xl p-7 md:p-9 ${
              tier.featured ? "bg-foreground text-background" : "bg-card text-foreground"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-medium tracking-tight">{tier.name}</h3>
              {tier.featured ? (
                <span className="rounded-full bg-pink px-3 py-1 text-xs font-medium text-foreground">
                  Most booked
                </span>
              ) : null}
            </div>
            <p className="mt-10">
              <span className="block text-sm opacity-70">from</span>
              <span className="font-condensed text-7xl leading-none font-bold">{tier.price}</span>
            </p>
            <p className="mt-5 opacity-80">{tier.line}</p>
            <ul
              className={`mt-7 flex-1 space-y-3 border-t pt-7 ${
                tier.featured ? "border-background/20" : "border-foreground/15"
              }`}
            >
              {tier.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    className={`mt-2 size-2 shrink-0 rounded-full ${tier.featured ? "bg-accent" : "bg-orange"}`}
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onBudget(tier.budget)}
              className={`${tier.featured ? accentButton : primaryButton} mt-9 self-start`}
            >
              Start with {tier.name}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Floors are for one brand in one market. I reply within two working days.
      </p>
    </Section>
  );
}

export function ContactSection({ onBrief }: { onBrief: () => void }) {
  return (
    <section id="contact" className="bg-foreground px-(--gutter) pt-(--section) pb-8 text-background">
      <div className="mx-auto w-full max-w-[1440px]">
        <Kicker n="05">Contact</Kicker>
        <h2 className="font-display text-hero text-balance">
          Tell me what you need <em className="text-accent">in market.</em>
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-xl opacity-80">
              A product, a month of social, or a launch. A few lines is enough to start.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onBrief} className={accentButton}>
                Start a brief
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
              <a
                href={CONTACT.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-background/30 px-6 text-sm font-medium transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                View my CV (PDF)
              </a>
            </div>
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <div>
              <dt className="text-sm opacity-60">Email</dt>
              <dd className="mt-1 text-lg">
                <a className="underline-offset-4 hover:text-accent hover:underline" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm opacity-60">Phone</dt>
              <dd className="mt-1 text-lg">
                <a className="underline-offset-4 hover:text-accent hover:underline" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm opacity-60">LinkedIn</dt>
              <dd className="mt-1 text-lg">
                <a
                  className="underline-offset-4 hover:text-accent hover:underline"
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {CONTACT.linkedinLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm opacity-60">Based</dt>
              <dd className="mt-1 text-lg">{CONTACT.based}</dd>
            </div>
          </dl>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-background/20 pt-6 text-sm">
          <p className="opacity-70">
            © 2026 Emmanuel Okyere. Digital marketer and graphic designer. Accra.
          </p>
          <a href="#top" className="underline-offset-4 hover:text-accent hover:underline">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
