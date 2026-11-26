# Client Update Writer

One folder per client. Clear updates without mixing accounts.

Keeping multiple clients informed means juggling different voices, channels, reports, and pending approvals. Instead of re-explaining each account every week—or risking mixed-up numbers and tone—this workspace isolates every client's profile, source material, and update history in its own folder under `clients/<client>/`.

## Getting started

Open this project in StashBase and tell the Agent:

1. **"Set me up."** It asks about your work, your first client, and how you usually write to them—one question at a time—then safely clears the built-in examples while preserving any real files you've added.
2. **"Write this week's update for Roam Coffee from these notes."** Paste your notes or drop reports into `clients/<client>/references/`. The Agent reads only that client's folder, writes one ready-to-send version in their preferred structure and tone, saves it under `clients/<client>/updates/`, and syncs the dashboard.
3. **"Make it shorter and put what needs approval first."** It edits the same draft and checks whether you want to save that style preference as the client's default going forward.
4. **"Sent to Roam Coffee."** or **"Roam Coffee replied: cup photos sent."** It updates the client's status and pending blockers on the dashboard and logs substantive replies in their `references/` folder.
5. **"Add a client: Kite Labs."** Share what you know. The Agent sets up a dedicated folder and dashboard card so accounts stay completely separate.

### Built-in examples

The template ships with two contrasting fictional clients so you can see how "one folder per client" works in practice:

* **Roam Coffee** (`clients/roam-coffee/`): a specialty coffee brand on Instagram, written for Maya (founder)—short, direct, and leading with **Need from you**.
* **Kite Labs** (`clients/kite-labs/`): a B2B software company on LinkedIn, written for David (Head of Growth)—formal, data-first, no casual openings, leading with **Results**.

All example names, metrics, and notes are invented. Saying **"Set me up."** removes only the verified example files and example dashboard cards, leaving your own files untouched.

## Client Dashboard

Open [the Client Dashboard](index.html) for an interactive Notion-style overview of every client:

* **One-line Chat prompts** under the title (plus a full **Prompts & workflow** reference below)—click any prompt to copy it straight into Chat.
* **Clients table & Gallery views** showing channel, contact, reporting preferences, weekly status (`Not started`, `Draft ready`, `Waiting approval`, `Sent`), last updated date, and anything currently **Waiting on client**.
* **Inline status switching** directly on the page—saved to `assets/clients.json` via StashBase—plus one-click links to each client's `profile.md` and latest update, and a per-client button to copy that client's weekly update prompt.
* **Automatic sync**: the Agent updates `assets/clients.json` whenever you add a client, write or edit an update, save a standing preference, mark an update sent, or log a reply.

## Make it yours

* **Your work and defaults:** edit [context/profile.md](context/profile.md), or tell the Agent.
* **Each client's brain:** everything for one client lives together in `clients/<client>/`—their `profile.md`, raw `references/`, and `updates/`.
* **Send on your terms:** review the saved update and send it through your usual email, Slack, or messaging tool, then tell the Agent `"Sent to [client]."` (or flip the status right on the dashboard).

## Files

* `AGENTS.md`: the Agent's role, task table, fact & client-isolation rules, and dashboard sync rules.
* `CLAUDE.md`: points Claude to `AGENTS.md`.
* `index.html`: interactive Client Dashboard.
* `assets/clients.json`: dashboard client list and status data.
* `assets/banner.svg`: custom header illustration for the dashboard.
* `assets/dashboard.css` and `assets/dashboard.js`: dashboard layout, Notion-style views, interactive status updates, and copy buttons.
* `assets/lucide-LICENSE.txt`: ISC license for the Lucide copy icon.
* `context/profile.md`: your agency or personal background and default writing preferences.
* `clients/<client>/profile.md`: one client's background, channel, reader, goals, and reporting preferences.
* `clients/<client>/references/`: original source material for that client (notes, PDFs, exports, client replies).
* `clients/<client>/updates/`: saved updates for that client (`YYYY-MM-DD-<topic>.md`).
* `workflows/setup.md`: first setup, safe example cleanup, and adding a client.
* `workflows/write.md`: storing material, writing, editing with preference confirmation, and marking sent / logging replies.

The copy icon is from [Lucide](https://lucide.dev/icons/copy), under the ISC license.
