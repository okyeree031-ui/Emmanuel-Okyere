import { createServerFn } from "@tanstack/react-start";

import { draftNotesSchema, type DraftResult } from "./brief-draft";
import { draftBriefFromNotes } from "./brief-draft.server";

/** Public: any visitor may ask for their own notes to be tidied; nothing is stored. */
export const draftBrief = createServerFn({ method: "POST" })
  .inputValidator((d) => draftNotesSchema.parse(d))
  .handler(async ({ data }): Promise<DraftResult> => draftBriefFromNotes(data.notes));
