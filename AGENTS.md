<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Page and panels
- The site is one page (`src/routes/index.tsx`) of sections from `src/components/portfolio/sections.tsx`; design tokens, type scale and spacing variables live in `src/styles.css`. Why: the look follows the user's agency brief, and one token file keeps it consistent.
- The menu and the contact form are slide-in panels built on `SlidePanel` (`site-panel.tsx`, Radix Dialog). The contact form exists only in `ContactPanel`; anything that starts a brief calls `applyBrief`/`openContact` in the index route. Why: one form, with focus trapping and Escape handled by the dialog.
- Lenis smooth scroll is created in the index route with a dynamic import, skipped for reduced motion, and stopped while a panel is open; scrollable panel content carries `data-lenis-prevent`. Why: Lenis would otherwise scroll the page behind an open panel.

## Contact form
- Briefs are validated by `src/lib/brief-schema.ts` (shared by form and server), stored in `brief_submissions` through the `submitBrief` server function with the admin client, then emailed with `notifyOwner`. Why: visitors must never read submissions, and every brief has to reach the owner.
- Site copy and lists live in `src/data/portfolio.ts`. Why: one place to edit text, prices and form options.

## Scroll text reveal
- `useScrollReveal` (called once in the index route) marks the innermost text blocks below the fold with `data-reveal` and the CSS in `src/styles.css` animates them; never per-component animation wrappers. Why: one observer, no class-name clashes with React, and text shows normally without JS or with reduced motion.
- Section headings (`h2`) get `data-wipe` from the same hook and are uncovered line by line with a CSS mask of line bands (`--w1`…`--w6`, `--lh`); never split heading text into extra DOM nodes. Why: React keeps owning the text.
- Other motion: the opening screen (`Intro`) is CSS-only, `CountUp` animates a figure's text node, and `useScrollGlide` writes `--glide` for the footer name; each is skipped for reduced motion and shows the final state without JS. Why: content must never depend on an animation finishing.
