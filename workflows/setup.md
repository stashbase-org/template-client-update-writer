# Set Me Up

Read my existing files first. Ask these one at a time, waiting for each answer. Keep each question short and skip anything I've already supplied.

1. **What work do you do, and what do you usually update clients about?** For example, social media campaigns, growth reporting, deliverables, or product changes.
2. **Who should we set up first, and what do they need from your updates?** Learn the client, channel, intended reader, main goal, and how they like updates structured. Use any background I provide.
3. **Can you share a past update that sounds like you?** If I don't have one, ask for my preferred tone, language, and channel instead.

Then do the setup in one go:

* Replace the example [profile.md](../context/profile.md) with my own background and default writing preferences, removing the `example_id` frontmatter. If I skip a style sample, start with plain, direct writing in my language.
* Create `clients/<client>/profile.md` (using a short, lowercase hyphenated folder name like `roam-coffee`) from what I told you. Include business and relationship, channel and reader, goal and scope, and writing preferences. Don't fill gaps with fictional details.
* Save supplied source material in `clients/<client>/references/`. Save my past updates for that client in `clients/<client>/updates/`; use the date I provide, or a title without an invented date. Create `references/` and `updates/` when there is something to save.
* Clear the built-in examples using the safety rules below, then add my new client's card to [assets/clients.json](../assets/clients.json) (without `"example": true`). Set `status` to `"Not started"` unless I already shared a current draft or recent update, and populate `channel`, `contact`, `style`, `lastUpdated`, `waitingOn`, and `latestUpdate` from confirmed facts only.
* If I've already supplied material and asked for an update, follow [write.md](write.md). Otherwise, tell me setup is ready and invite me to share the material for my first update.
* Briefly tell me what you saved and where.

## Clear the examples safely

The built-in example files carry `example_id: client-update-writer-demo-v2` in their frontmatter:

* `context/profile.md` — replace its fictional content with mine (keep any real edits I already made).
* `clients/roam-coffee/profile.md`
* `clients/roam-coffee/references/2026-11-27-week-48.md`
* `clients/roam-coffee/updates/2026-11-27-weekly-update.md`
* `clients/kite-labs/profile.md`
* `clients/kite-labs/references/2026-11-27-week-48.md`
* `clients/kite-labs/updates/2026-11-27-weekly-update.md`

Follow these safety checks strictly on first setup:

* Read each listed file before deleting it. Delete **only** a listed file that still has `example_id: client-update-writer-demo-v2` and contains only the fictional example.
* If I added my own real files—whether inside `clients/` or even inside an example folder—**never** delete them. Remove an example folder (`clients/roam-coffee/` or `clients/kite-labs/` and its subfolders) only when it is completely empty after removing verified example files.
* Re-read `assets/clients.json` right before editing. Remove **only** entries where `"example": true`. Keep `schemaVersion`, any real client entries I already added, and any other existing fields. Once no `"example": true` entries remain, the dashboard automatically hides its example notice—do not edit `index.html`.
* On later runs of "Set me up" or "Add a client", skip example cleanup and update only what my answers change. Keep all existing real clients, files, and dashboard records intact.

## Another client

Read [profile.md](../context/profile.md) and check `clients/` and [assets/clients.json](../assets/clients.json) to see whether the client already exists. Use the background I give you; ask only for anything essential to identify the client, channel, and recipient.

Create or update `clients/<client>/profile.md` using the same structure. Reuse my default writing preferences unless this client needs something different. Save any supplied material in `clients/<client>/references/` or `clients/<client>/updates/`. Re-read `assets/clients.json` and add or update that client's card without `"example": true`. Don't rerun example cleanup or rewrite `context/profile.md`.
