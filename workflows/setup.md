# Set Me Up

Read my existing files first. Ask these one at a time, waiting for each answer. Keep each question short and skip anything I've already supplied.

1. **What work do you do, and what do you usually update clients about?** For example, campaign progress, results, deliverables, or product changes.
2. **Who should we set up first, and what do they need from your updates?** Learn the client, our relationship, the intended reader, and the main goal. Use any background I provide.
3. **Can you share an update that sounds like you?** If I don't have one, ask for my preferred tone, language, and channel instead.

Then do the setup in one go:

* Replace the example profile with my own background and confirmed writing preferences. If I skip a style sample, start with plain, friendly writing in my language.
* Create `context/clients/<client>.md` from what I told you. Include business and relationship, goals and scope, and the reader's preferences. Don't fill gaps with fictional details.
* Use a short, readable client name consistently for their background file and their `references/` and `updates/` folders. Create folders when there's something to save.
* Save supplied background material in `references/<client>/`. Save my past client updates in `updates/<client>/`; use the date I provide, or a title without an invented date.
* Clear the fictional example using the rules below. Remove the example marker and introduction from context files you replace with my information.
* If I've already supplied material and asked for an update, follow [write.md](write.md). Otherwise, tell me setup is ready and invite me to share the material for my first update.
* Briefly tell me what you saved and where.

## Clear the example safely

The sample files have `example_id: client-update-writer-demo-v1` at the top:

* `context/profile.md` — replace its fictional content with mine.
* `context/clients/example-client.md`
* `references/example-client/campaign-notes.md`
* `updates/example-client/2026-11-06-weekly-campaign-update.md`
* `updates/example-client/2026-11-13-weekly-campaign-update.md`

Read each file before removing it. Delete only a listed file that still has this marker and contains only the fictional example. If I've added real material, preserve it and move it to the appropriate client if that relationship is clear. Don't delete whole folders or unlisted files.

When clearing the template example, remove the section between `<!-- BEGIN TEMPLATE EXAMPLE -->` and `<!-- END TEMPLATE EXAMPLE -->` from `index.html`, including the markers. These links point to the sample files being removed. Leave the rest of the page and its assets unchanged. If the section is already gone, skip this step.

On later setup runs, update only what my answers change. Keep my existing clients, material, and updates. Never clear data just because I say "Set me up" again.

## Another client

Read my profile and check whether the client already exists. Use the background I give you; ask only for anything essential to identify the client and the recipient.

Create or update their background using the same structure. Reuse my general writing preferences unless this client needs something different. Save any supplied material in their own folders. Don't rerun example cleanup or rewrite my profile.
