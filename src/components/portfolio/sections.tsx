import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { FILTERS, PROJECTS, SERVICES, STATS, STEPS, TIERS, type Filter } from "@/data/portfolio";
import { cardClass, ghostButton, Kicker, primaryButton, Section } from "./section";

const h2 = "font-display text-5xl leading-[1.02] text-foreground lg:text-6xl";
const lead = "mt-6 text-lg leading-relaxed text-foreground/85";

export function AboutSection() {
  return (
    <Section id="about" side="right">
      <Kicker n="01">About</Kicker>
      <h2 className={h2}>I make marketing feel specific.</h2>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
        <p>
          I am a digital marketer and graphic designer in Accra, training through Generation Ghana
          and studying Information Technology at KNUST. I came up through hardware and networking,
          so I treat a campaign like a system: it has to be diagnosable, not just decorated.
        </p>
        <p>
          The work is social, search, email, ads, and the graphics that carry them. Canva and
          Photoshop for the picture. CapCut for the cut. Analytics for the part where we stop
          guessing.
        </p>
        <p>
          Before the bootcamp I supported property-rate clients at KEEA Municipal Assembly and
          worked as a field enumerator with the Ghana National Household Registry and Esoko. I am
          comfortable talking to people, then turning that into a clear next step.
        </p>
      </div>

      <dl className="mt-10 grid gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.value} className={`${cardClass} px-5 py-5`}>
            <dt className="font-display text-4xl text-primary">{stat.value}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-foreground/75">{stat.label}</dd>
          </div>
        ))}
      </dl>

      <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {STEPS.map((step) => (
          <li key={step.n}>
            <p className="text-xs font-semibold tracking-[0.28em] text-accent">{step.n}</p>
            <h3 className="mt-1 font-display text-2xl text-foreground">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-foreground/75">{step.copy}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ServicesSection() {
  return (
    <Section id="services" side="left">
      <Kicker n="02">Services</Kicker>
      <h2 className={h2}>What I do</h2>
      <p className={lead}>
        Marketing is the plan. Design is how it shows up. I do both, and I can explain the numbers
        after.
      </p>
      <ul className="mt-9 grid gap-3 sm:grid-cols-2">
        {SERVICES.map((service, index) => (
          <li key={service.title} className={`${cardClass} flex flex-col p-5`}>
            <span className="text-xs font-semibold tracking-[0.28em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-2xl text-foreground">{service.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/85">{service.copy}</p>
            <p className="mt-3 text-sm leading-relaxed text-foreground/60">{service.note}</p>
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
    <Section id="projects" side="right">
      <Kicker n="03">Projects</Kicker>
      <h2 className={h2}>Things worth salvaging.</h2>
      <p className={lead}>
        Systems, kits, and plans. Each one started as a commercial problem, not a pretty picture.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => onFilter(f)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors [text-shadow:none] ${
                active
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-foreground/25 bg-background/40 text-foreground backdrop-blur-md hover:border-accent"
              }`}
            >
              {f}
              <span className="tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-5 space-y-3">
        {shown.map((p) => {
          const expanded = open === p.id;
          return (
            <li key={p.id} className={cardClass}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`project-${p.id}`}
                  onClick={() => setOpen(expanded ? null : p.id)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 text-left"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-2xl text-foreground">{p.title}</span>
                    <span className="mt-1 block text-sm text-foreground/70">
                      {p.client} · {p.category} · {p.year}
                    </span>
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-accent transition-transform ${expanded ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {expanded ? (
                <div id={`project-${p.id}`} className="border-t border-foreground/15 px-5 pt-4 pb-5">
                  <p className="leading-relaxed text-foreground/90">{p.summary}</p>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="font-semibold tracking-widest text-accent uppercase">My part</dt>
                      <dd className="mt-1 leading-relaxed text-foreground/80">{p.role}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold tracking-widest text-accent uppercase">Result</dt>
                      <dd className="mt-1 leading-relaxed text-foreground/80">{p.outcome}</dd>
                    </div>
                  </dl>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.deliverables.map((d) => (
                      <li
                        key={d}
                        className="rounded-full border border-foreground/20 px-3 py-1 text-xs text-foreground/80"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => onBrief(p.interest)} className={`${ghostButton} mt-5`}>
                    Start a brief like this
                  </button>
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
    <Section id="price" side="left">
      <Kicker n="04">Price</Kicker>
      <h2 className={h2}>Starting points in cedis.</h2>
      <p className={lead}>
        Floors for a single brand. Scope, rush, and ad spend sit on top. A first call is free.
      </p>
      <ul className="mt-9 space-y-3">
        {TIERS.map((tier) => (
          <li
            key={tier.name}
            className={`${cardClass} p-6 ${tier.featured ? "border-primary/80 shadow-glow" : ""}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-foreground uppercase">
                {tier.name}
                {tier.featured ? (
                  <span className="rounded-full bg-primary px-2.5 py-1 text-[0.65rem] tracking-widest text-primary-foreground">
                    Most booked
                  </span>
                ) : null}
              </h3>
              <p className="font-display text-4xl text-foreground">
                <span className="mr-2 font-sans text-xs tracking-widest text-foreground/60 uppercase">from</span>
                {tier.price}
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">{tier.line}</p>
            <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-foreground/90 sm:grid-cols-2">
              {tier.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onBudget(tier.budget)}
              className={`${tier.featured ? primaryButton : ghostButton} mt-5`}
            >
              Start with {tier.name}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-foreground/70">
        Floors are for one brand in one market. I reply within two working days.
      </p>
    </Section>
  );
}
