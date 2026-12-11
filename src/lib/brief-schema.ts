import { z } from "zod";

import { BUDGETS, INTERESTS } from "@/data/portfolio";

const interests: readonly string[] = INTERESTS;
const budgets: readonly string[] = BUDGETS;

/** Rules for a brief sent through the contact form; shared by the form and the server. */
export const briefSchema = z.object({
  name: z.string().trim().min(2, "Add your name.").max(120, "That name is too long."),
  email: z
    .string()
    .trim()
    .max(254, "That email does not look right.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "That email does not look right."),
  company: z.string().trim().max(160, "That is too long."),
  interest: z.string().refine((v) => interests.includes(v), "Choose what you need."),
  budget: z.string().refine((v) => v === "" || budgets.includes(v), "Choose a budget from the list."),
  message: z.string().trim().min(12, "A sentence or two is enough.").max(4000, "Please shorten the message."),
  /** Hidden field people leave empty; bots fill it. */
  trap: z.string().max(200),
});

export type BriefInput = z.infer<typeof briefSchema>;
