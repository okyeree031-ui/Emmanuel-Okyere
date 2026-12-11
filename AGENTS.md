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

## 3D scroll scene
- The 3D scene lives in `src/components/ocean/` and is loaded with `React.lazy` inside `<ClientOnly>`; page text stays server-rendered. Why: three.js cannot render on the server, and the copy must stay crawlable.
- Scroll and pointer values are written to `scroll-state.ts` by the page and read in `useFrame`; never put them in React state. Why: per-frame state updates re-render the canvas.
- Models are procedural (no downloaded files). Why: no CC0 whale/shipwreck source was available without an API key.
- Camera position follows `sceneIndexAt` in `src/routes/index.tsx`: one `STOPS` entry and one `<Slot>` per scene, with `SECTION_COUNT` matching. Why: sections differ in height, so scroll fraction alone would desync text and scene.

## Contact form
- Briefs are validated by `src/lib/brief-schema.ts` (shared by form and server), stored in `brief_submissions` through the `submitBrief` server function with the admin client, then emailed with `notifyOwner`. Why: visitors must never read submissions, and every brief has to reach the owner.
- Site copy and lists live in `src/data/portfolio.ts`. Why: one place to edit text, prices and form options.
