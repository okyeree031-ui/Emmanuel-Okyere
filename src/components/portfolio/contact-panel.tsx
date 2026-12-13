import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";

import { BUDGETS, CONTACT, INTERESTS } from "@/data/portfolio";
import { draftNotesSchema } from "@/lib/brief-draft";
import { draftBrief } from "@/lib/brief-draft.functions";
import { briefSchema } from "@/lib/brief-schema";
import { submitBrief } from "@/lib/briefs.functions";
import { ghostButton, primaryButton } from "./section";
import { SlidePanel } from "./site-panel";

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
  "min-h-12 w-full rounded-md border border-input bg-card px-4 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium tracking-tight">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The slide-in contact panel; the only place the brief form lives. */
export function ContactPanel({
  open,
  onOpenChange,
  preset,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset: BriefPreset;
}) {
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
        setOriginal(null);
        setDraftNote(null);
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  // AI helper: rewrites the visitor's rough notes into a brief they can still edit.
  const [draftNote, setDraftNote] = useState<{ tone: "info" | "error"; text: string } | null>(null);
  const [original, setOriginal] = useState<string | null>(null);
  const tidy = useServerFn(draftBrief);
  const draft = useMutation({
    mutationFn: (notes: string) => tidy({ data: { notes } }),
    onSuccess: (result, notes) => {
      if (!result.ok) {
        setDraftNote({
          tone: "error",
          text:
            result.reason === "busy"
              ? "The AI helper is busy right now. Your notes are unchanged, and you can send them as they are."
              : "The AI helper could not tidy that. Your notes are unchanged, and you can send them as they are.",
        });
        return;
      }
      setOriginal(notes);
      setFields((current) => ({
        ...current,
        message: result.brief,
        interest: current.interest || result.interest,
      }));
      setErrors({});
      setDraftNote({ tone: "info", text: "Rewritten by AI from your notes. Check it and edit anything before you send." });
    },
    onError: () =>
      setDraftNote({
        tone: "error",
        text: "The AI helper could not tidy that. Your notes are unchanged, and you can send them as they are.",
      }),
  });

  const onTidy = () => {
    if (draft.isPending) return;
    const parsed = draftNotesSchema.safeParse({ notes: fields.message });
    if (!parsed.success) {
      setDraftNote({ tone: "error", text: parsed.error.issues[0]?.message ?? "Add some notes first." });
      return;
    }
    setDraftNote(null);
    draft.mutate(parsed.data.notes);
  };

  const onUndo = () => {
    if (original === null) return;
    setFields((current) => ({ ...current, message: original }));
    setOriginal(null);
    setDraftNote(null);
  };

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
    <SlidePanel
      open={open}
      onOpenChange={onOpenChange}
      title="Start a brief"
      description="Send Emmanuel a short brief"
    >
      {reference ? (
        <div role="status" className="mt-6">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Check className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-6 font-display text-5xl leading-[0.95] tracking-tight">Brief received.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Reference <span className="font-semibold text-foreground">{reference}</span>. I reply within
            two working days.
          </p>
          <button type="button" onClick={() => setReference(null)} className={`${ghostButton} mt-8`}>
            Send another
          </button>
        </div>
      ) : (
        <>
          <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
            Tell me what you need <em>in market.</em>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A product, a month of social, or a launch. Rough notes are fine: the AI helper can turn
            them into a clear brief.
          </p>
          <form className="mt-8 grid gap-5" onSubmit={onSubmit} noValidate>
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
                rows={original !== null ? 12 : 5}
                value={fields.message}
                readOnly={draft.isPending}
                onChange={(e) => set("message", e.target.value)}
                className={`${control} py-3`}
                placeholder="Rough notes are fine. What do you need, who is it for, and by when?"
                {...describe("message", `${baseId}-message`)}
              />
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={onTidy}
                  disabled={draft.isPending}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
                >
                  <Sparkles className="size-4" aria-hidden="true" />
                  {draft.isPending ? "Writing your brief…" : "Turn my notes into a brief"}
                </button>
                {original !== null && !draft.isPending ? (
                  <button
                    type="button"
                    onClick={onUndo}
                    className="min-h-11 text-sm font-medium underline underline-offset-4 hover:text-orange"
                  >
                    Use my own words
                  </button>
                ) : null}
              </div>
              <p
                role="status"
                className={`mt-2 text-sm ${draftNote?.tone === "error" ? "text-destructive" : "text-muted-foreground"}`}
              >
                {draftNote?.text ?? ""}
              </p>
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
              <p role="alert" className="text-sm text-destructive">
                The brief could not be sent. Please try again, or email {CONTACT.email}.
              </p>
            ) : null}
            <button type="submit" disabled={mutation.isPending} className={`${primaryButton} justify-self-start`}>
              {mutation.isPending ? "Sending…" : "Send the brief"}
            </button>
          </form>
        </>
      )}
    </SlidePanel>
  );
}
