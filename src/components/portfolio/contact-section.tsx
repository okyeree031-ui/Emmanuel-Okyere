import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";

import { BUDGETS, CONTACT, INTERESTS } from "@/data/portfolio";
import { briefSchema } from "@/lib/brief-schema";
import { submitBrief } from "@/lib/briefs.functions";
import { cardClass, ghostButton, Kicker, primaryButton, Section } from "./section";

export type BriefPreset = { interest: string; budget: string; nonce: number };

type Fields = {
  name: string;
  email: string;
  company: string;
  interest: string;
  budget: string;
  message: string;
  trap: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", company: "", interest: "", budget: "", message: "", trap: "" };

const control =
  "min-h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring/50";

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold tracking-[0.2em] text-foreground/75 uppercase">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-primary">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactSection({ preset }: { preset: BriefPreset }) {
  const baseId = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [reference, setReference] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const send = useServerFn(submitBrief);
  const mutation = useMutation({
    mutationFn: (input: Fields) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        setReference(result.reference);
        setFields(EMPTY);
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  useEffect(() => {
    if (!preset.nonce) return;
    setFields((current) => ({
      ...current,
      interest: preset.interest || current.interest,
      budget: preset.budget || current.budget,
    }));
    setReference(null);
  }, [preset]);

  const set = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = briefSchema.safeParse(fields);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in EMPTY && !next[key as keyof Fields]) {
          next[key as keyof Fields] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(fields);
  };

  const describe = (key: keyof Fields, id: string) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};

  return (
    <Section id="contact" side="right">
      <Kicker n="05">Contact</Kicker>
      <h2 className="font-display text-5xl leading-[1.02] text-foreground lg:text-6xl">
        Tell me what you need <em className="text-primary">in market.</em>
      </h2>
      <p className="mt-6 text-lg leading-relaxed text-foreground/85">
        A product, a month of social, or a launch. A few lines is enough to start.
      </p>

      <dl className="mt-8 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold tracking-widest text-accent uppercase">Email</dt>
          <dd className="mt-1">
            <a className="text-foreground underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold tracking-widest text-accent uppercase">Phone</dt>
          <dd className="mt-1">
            <a className="text-foreground underline-offset-4 hover:underline" href={CONTACT.phoneHref}>
              {CONTACT.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold tracking-widest text-accent uppercase">LinkedIn</dt>
          <dd className="mt-1">
            <a
              className="text-foreground underline-offset-4 hover:underline"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {CONTACT.linkedinLabel}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold tracking-widest text-accent uppercase">Based</dt>
          <dd className="mt-1 text-foreground">{CONTACT.based}</dd>
        </div>
      </dl>

      <div className={`${cardClass} mt-9 p-6 md:p-7`}>
        {reference ? (
          <div role="status">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-4xl text-foreground">Brief received.</h3>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85">
              Reference <span className="font-semibold text-accent">{reference}</span>. I reply within two
              working days.
            </p>
            <button type="button" onClick={() => setReference(null)} className={`${ghostButton} mt-6`}>
              Send another
            </button>
          </div>
        ) : (
          <form className="grid gap-5" onSubmit={onSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`${baseId}-name`} label="Name" error={errors.name}>
                <input
                  id={`${baseId}-name`}
                  name="name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={control}
                  placeholder="Your name"
                  {...describe("name", `${baseId}-name`)}
                />
              </Field>
              <Field id={`${baseId}-email`} label="Email" error={errors.email}>
                <input
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => set("email", e.target.value)}
                  className={control}
                  placeholder="Work email"
                  {...describe("email", `${baseId}-email`)}
                />
              </Field>
            </div>
            <Field id={`${baseId}-company`} label="Company" error={errors.company}>
              <input
                id={`${baseId}-company`}
                name="organization"
                autoComplete="organization"
                value={fields.company}
                onChange={(e) => set("company", e.target.value)}
                className={control}
                placeholder="Optional"
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`${baseId}-interest`} label="Need" error={errors.interest}>
                <select
                  id={`${baseId}-interest`}
                  name="interest"
                  value={fields.interest}
                  onChange={(e) => set("interest", e.target.value)}
                  className={control}
                  {...describe("interest", `${baseId}-interest`)}
                >
                  <option value="">Select</option>
                  {INTERESTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id={`${baseId}-budget`} label="Budget" error={errors.budget}>
                <select
                  id={`${baseId}-budget`}
                  name="budget"
                  value={fields.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  className={control}
                >
                  <option value="">Select</option>
                  {BUDGETS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field id={`${baseId}-message`} label="The launch" error={errors.message}>
              <textarea
                id={`${baseId}-message`}
                name="message"
                rows={5}
                value={fields.message}
                onChange={(e) => set("message", e.target.value)}
                className={`${control} py-3`}
                placeholder="What are you launching, and when?"
                {...describe("message", `${baseId}-message`)}
              />
            </Field>
            <div className="hidden" aria-hidden="true">
              <label htmlFor={`${baseId}-site`}>Leave this empty</label>
              <input
                id={`${baseId}-site`}
                name="site"
                tabIndex={-1}
                autoComplete="off"
                value={fields.trap}
                onChange={(e) => set("trap", e.target.value)}
              />
            </div>
            {failed ? (
              <p role="alert" className="text-sm text-primary">
                The brief could not be sent. Please try again, or email {CONTACT.email}.
              </p>
            ) : null}
            <button type="submit" disabled={mutation.isPending} className={`${primaryButton} justify-self-start`}>
              {mutation.isPending ? "Sending…" : "Send the brief"}
            </button>
          </form>
        )}
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/15 pt-6 text-sm text-foreground/70">
        <p>© 2026 Emmanuel Okyere. Digital marketer and graphic designer. Accra.</p>
        <a href="#top" className="text-foreground underline-offset-4 hover:text-accent hover:underline">
          Back to the surface ↑
        </a>
      </footer>
    </Section>
  );
}
