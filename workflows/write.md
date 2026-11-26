# Write a Client Update

## Keep new material

Read [profile.md](../context/profile.md) and identify the client. If that isn't clear, ask before storing or using the material. For a new client, follow [setup.md](setup.md#another-client).

* Check only the intended client's folder: `clients/<client>/profile.md`, `clients/<client>/references/`, and `clients/<client>/updates/`, including files I've added myself.
* Keep original files unchanged. Save new notes I give you in Chat as a dated file in `clients/<client>/references/` (for example, `YYYY-MM-DD-notes.md`), unless they're already saved. Preserve the facts, dates, and uncertainties; don't add your own conclusions.
* Save my past updates to `clients/<client>/updates/`. If a sample belongs to someone else, keep it in `clients/<client>/references/` as a clearly labeled style reference, not as my sent update.
* Record confirmed changes to background and preferences in `clients/<client>/profile.md` (and sync [assets/clients.json](../assets/clients.json) if contact, channel, style tags, or blockers changed).
* If I'm only sharing material, save it and tell me where. Don't write an update until I ask.

## Before writing

* Read `clients/<client>/profile.md`, the relevant source material in `clients/<client>/references/`, and recent updates in `clients/<client>/updates/`. Never read or pull facts from another client's folder.
* Establish who will receive this, the period or event it covers, the channel, and what I want them to understand or do. Use the context and my request; don't ask me to fill out a form.
* Find what's changed since the previous update. Check whether previous plans actually happened before writing about them as completed.
* Use sources from the relevant period. Newer facts shouldn't be slipped into an older update.
* When an essential fact is missing or conflicting, ask for the missing details together. If a detail isn't needed, leave it out. Don't put guesses or unresolved placeholders in the client copy.

## Writing

Write one version directly unless I ask to discuss the angle or outline first.

Lead with what matters to this reader. Build from what happened to what it means and what comes next, using only the parts this update needs. Don't force every message into the same sections.

* **Progress or delivery:** say what's complete, what's still underway, and what needs input.
* **Results:** keep metric names and reporting periods clear. Compare like with like. Explain uncertainty without inventing a cause.
* **Product changes:** explain what the recipient can now do, who has access, and how to start, where the material supports it.
* **Plans or recommendations:** distinguish what we've agreed from what I'm proposing. Don't create commitments for either side.
* Make any request specific: what I need, from whom, and by when if a date is provided.

Follow `clients/<client>/profile.md` first, then [context/profile.md](../context/profile.md). For email, include a useful subject line and a body ready to send. For a short message, keep the format natural to that channel. Leave source notes and questions for me out of the copy.

## Save and edit

Save the update right away in `clients/<client>/updates/YYYY-MM-DD-<topic>.md`, using today's date for a new draft. Keep the title and client copy in the file. Don't add internal review notes or an `example_id` marker.

When I request several channel versions of the same update, put them in that file under clear headings. Create separate files for different recipients if the content needs to differ.

Sync [assets/clients.json](../assets/clients.json) right after saving (re-read it first so any status changes made on the dashboard stay intact):

* Set `latestUpdate` to the saved filename and `lastUpdated` to today's `YYYY-MM-DD`.
* For a new draft, set `status` to `"Draft ready"` (don't mark it `"Sent"` until I confirm I sent it).
* Update `waitingOn` with the specific item/approval needed from the client, or `""` if none.

When editing an update:

* Revise the original file in `clients/<client>/updates/` and sync `assets/clients.json` if `waitingOn` or the update's date/file changed.
* If I ask for a format, structure, or tone change (for example, "put what needs approval first", "make it shorter", or "drop the casual opening") without saying whether it should apply going forward, finish the edit first and add one brief question at the end of your reply: `Want me to make this the default for [client]?`
* If I confirm, record the preference in `clients/<client>/profile.md` and sync that client's `style` tags in `assets/clients.json`. Don't make it permanent unless I say so.

End with a short line saying what you saved and where. Surface any material limitation separately in Chat. Saving doesn't mean the update was sent.

## Mark sent or log a reply

Triggers: `Sent to [client].`, `Sent [client]'s update.`, `[client] replied: ...`, or similar short follow-ups.

* **When marked sent:** Re-read [assets/clients.json](../assets/clients.json) and update that client's `status` to `"Sent"`—or `"Waiting approval"` if I say I'm waiting on their sign-off or assets. Update `waitingOn` if the pending request changed or was cleared.
* **When logging a client reply:**
  * If the reply contains new decisions, approvals, feedback, assets, dates, or blockers, save a concise dated record in `clients/<client>/references/YYYY-MM-DD-client-reply.md` (preserving what the client actually said without inventing extra commitments).
  * Re-read `assets/clients.json` and update `waitingOn` (clear resolved blockers to `""`, or record any new item waiting on the client) and `status` if it changed.
  * If the reply reveals a standing preference or changed background, update `clients/<client>/profile.md` (ask first if it's unclear whether it's permanent or if it conflicts with existing notes) and sync `assets/clients.json`.
* End with a short line saying what changed and where.
