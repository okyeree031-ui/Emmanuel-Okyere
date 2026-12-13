import { describe, expect, it } from "vitest";

import { draftNotesSchema, draftOutputSchema, NOTES_MAX, NOTES_MIN } from "@/lib/brief-draft";

describe("AI brief helper rules", () => {
  it("needs at least 20 characters of notes", () => {
    expect(draftNotesSchema.safeParse({ notes: "a".repeat(NOTES_MIN - 1) }).success).toBe(false);
    expect(draftNotesSchema.safeParse({ notes: "a".repeat(NOTES_MIN) }).success).toBe(true);
  });
  it("refuses notes longer than 2000 characters", () => {
    expect(draftNotesSchema.safeParse({ notes: "a".repeat(NOTES_MAX) }).success).toBe(true);
    expect(draftNotesSchema.safeParse({ notes: "a".repeat(NOTES_MAX + 1) }).success).toBe(false);
  });
  it("only accepts a service from the form's list", () => {
    expect(draftOutputSchema.safeParse({ brief: "Project: a flyer.", interest: "Brand graphics" }).success).toBe(true);
    expect(draftOutputSchema.safeParse({ brief: "Project: a flyer.", interest: "Web development" }).success).toBe(false);
  });
});
