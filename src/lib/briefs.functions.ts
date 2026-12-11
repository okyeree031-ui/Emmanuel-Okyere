import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { briefSchema } from "./brief-schema";

export type SubmitBriefResult = { ok: true; reference: string } | { ok: false };

export const submitBrief = createServerFn({ method: "POST" })
  .inputValidator((d) => briefSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitBriefResult> => {
    const { name, email, company, interest, budget, message, trap } = data;
    const id = crypto.randomUUID();
    const reference = `EO-${id.slice(0, 8).toUpperCase()}`;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("brief_submissions")
      .insert({ id, name, email, company, interest, budget, message });
    if (error) {
      console.error("brief insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true, reference }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "New brief from your portfolio",
        text: [
          `Reference: ${reference}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || "-"}`,
          `Need: ${interest}`,
          `Budget: ${budget || "-"}`,
          "",
          message,
        ].join("\n"),
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `brief-${id}` },
    );
    return { ok: true, reference };
  });
