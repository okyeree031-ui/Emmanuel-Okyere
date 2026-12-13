import { z } from "zod";

import { INTERESTS } from "@/data/portfolio";

/** Shortest and longest rough notes the AI helper accepts. */
export const NOTES_MIN = 20;
export const NOTES_MAX = 2000;

/** Rules for the rough notes a visitor asks the AI helper to tidy; shared by form and server. */
export const draftNotesSchema = z.object({
  notes: z
    .string()
    .trim()
    .min(NOTES_MIN, "Write a few more words first, then I can tidy them.")
    .max(NOTES_MAX, "Shorten your notes a little, then try again."),
});

const interests: readonly string[] = INTERESTS;

/** What the model must return: the brief text and the closest service. */
export const draftOutputSchema = z.object({
  brief: z.string().trim().min(1).max(3500),
  interest: z.string().refine((v) => interests.includes(v)),
});

export type DraftResult =
  | { ok: true; brief: string; interest: string }
  | { ok: false; reason: "busy" | "failed" };
