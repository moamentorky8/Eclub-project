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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Keep theme selection in the shared site layout through `useTheme`, with browser-only preference storage and global semantic CSS tokens, so every page shares the same theme without server-side browser access.
- Adapt the existing routes for mobile rather than creating separate mobile pages; keep shared touch sizing and spacing in global styles and use narrow-screen grid tracks for text beside fixed controls to prevent clipping.
- Gallery items reference static files under `public/gallery/` (served from `/gallery/<name>.jpg`), never random image services or filtered array positions, so filtering cannot change the image assigned to an item.
- Keep AI Gateway calls inside server execution boundaries; build recommendations only from the shared club catalog and hydrate returned catalog IDs into known activities before rendering links.
- Keep plain-text normalization in the shared input module and validate catalog selections against known data, so browser forms and server functions apply the same input rules.
- Preserve provider package names, generated files, telemetry hook names, and managed configuration when renaming application code, because these are integration contracts.
- Exclude generated integration files from formatting enforcement, not behavioral lint rules, so provider regeneration does not cause formatting-only failures.
