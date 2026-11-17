# Client Update Writer

Keeping clients informed means bringing together work notes, reports, product details, and past conversations. Every new update can mean explaining the same background and writing preferences again.

This project keeps that context ready. Give the Agent your latest material and it helps you write a clear update in your voice: campaign progress, results, a delivery, or a product change. Each client's background and previous updates stay available for the next one.

## Getting started

Open this project in StashBase and tell the Agent:

1. **"Set me up."** It asks about your work, your first client, and how you usually write to them, one question at a time. If you have an old update, share it as a style reference.
2. **"Write this week's update for BrightDesk from these notes."** Paste your notes or add a report to the client's references folder. The Agent reads their background and relevant past updates, asks for any essential missing details, then writes and saves one version.
3. **"Make it shorter and bring the request to the top."** It edits the same update. Tell it when a preference should apply to future writing too.
4. **"Add another client."** Give it what you already know. It keeps their background, source material, and updates separate.

The template comes with a fictional example: Sam, a marketing consultant helping BrightDesk bring in demo requests. It includes client background, notes from two weeks, and two email drafts showing how the second update follows the first. All example names and figures are invented. Setup replaces the example with yours and preserves your own files.

## Quick guide

Open [the quick guide](index.html) for setup, instructions you can copy into Chat, and a map of your files. While the fictional example is present, it also links to the client background, source notes, and both drafts.

## Make it yours

* **Your work and writing style:** edit `context/profile.md`, or tell the Agent.
* **Your clients:** each has a background file in `context/clients/`, including the intended reader, goals, and preferences.
* **Your material:** add reports, meeting notes, or product information to the matching folder in `references/`, or paste them in Chat.
* **Your updates:** open the matching folder in `updates/`. Ask for an email, a short message, or another format when you write.

Everything works in Chat. Review the saved copy and send it through your usual channel when you're ready.

## Files

* `AGENTS.md`: the Agent's role, task guide, facts, and file rules.
* `CLAUDE.md`: points Claude to the same instructions.
* `.gitignore`: keeps local system files out of the repository.
* `index.html`: a compact usage guide with copyable instructions and example links.
* `assets/guide.css` and `assets/guide.js`: the guide's appearance and copy buttons.
* `assets/lucide-LICENSE.txt`: the license for the shared copy icon.
* `context/profile.md`: your work and shared writing preferences.
* `context/clients/`: one background file per client.
* `references/`: original material, grouped by client.
* `updates/`: your client updates, grouped by client.
* `workflows/setup.md`: first setup and adding a client.
* `workflows/write.md`: keeping new material, writing, and revising.

The copy icon is from [Lucide](https://lucide.dev/icons/copy), under the ISC license.
