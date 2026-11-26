(() => {
  "use strict";

  const DATA_PATH = "./assets/clients.json";
  const STATUSES = ["Not started", "Draft ready", "Waiting approval", "Sent"];
  const STATUS_COLOR = {
    "Not started": "k-gray",
    "Draft ready": "k-blue",
    "Waiting approval": "k-yellow",
    "Sent": "k-green",
  };

  const PATHS = {
    table: '<rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M2 6.5h12M2 9.8h12M6.5 6.5V13"/>',
    cards: '<rect x="2" y="3" width="5" height="4.4" rx="1"/><rect x="9" y="3" width="5" height="4.4" rx="1"/><rect x="2" y="9" width="5" height="4.4" rx="1"/><rect x="9" y="9" width="5" height="4.4" rx="1"/>',
    user: '<path d="M13 13.5v-1a2.8 2.8 0 0 0-2.8-2.8H5.8A2.8 2.8 0 0 0 3 12.5v1"/><circle cx="8" cy="5.2" r="2.4"/>',
    caret: '<path d="m4.5 6.5 3.5 3.5 3.5-3.5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
  };

  const icon16 = (name, cls = "i", width = 1.5) =>
    `<svg class="${cls}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

  const icon24 = (name, cls = "i", width = 1.8) =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
  const isObj = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const arr = (value) => (Array.isArray(value) ? value : []);
  const str = (value) => (typeof value === "string" ? value.trim() : "");
  const isDate = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);

  function safeSegment(segment) {
    const clean = str(segment);
    if (!clean || clean === "." || clean === ".." || clean.includes("/") || clean.includes("\\")) {
      return "";
    }
    return encodeURIComponent(clean);
  }

  function formatDate(iso) {
    if (!isDate(iso)) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function normalizeStyle(style) {
    if (Array.isArray(style)) {
      return style.map((item) => str(item)).filter(Boolean);
    }
    const text = str(style);
    if (!text) return [];
    return text.split(/\s*[·•,]\s*/).map((item) => item.trim()).filter(Boolean);
  }

  function channelColor(channel) {
    const lower = channel.toLowerCase();
    if (lower.includes("instagram")) return "k-coral";
    if (lower.includes("linkedin")) return "k-blue";
    if (lower.includes("email")) return "k-green";
    if (lower.includes("slack")) return "k-yellow";
    return "k-gray";
  }

  function normalize(rawData) {
    const src = isObj(rawData) ? rawData : {};
    const clients = arr(src.clients)
      .map((item, at) => {
        if (!isObj(item)) return null;
        const id = str(item.id);
        const name = str(item.name);
        if (!id || !name) return null;
        const status = STATUSES.includes(item.status) ? item.status : "Not started";
        return {
          at,
          id,
          name,
          channel: str(item.channel),
          contact: str(item.contact),
          style: normalizeStyle(item.style),
          status,
          lastUpdated: isDate(item.lastUpdated) ? item.lastUpdated : "",
          waitingOn: str(item.waitingOn),
          latestUpdate: str(item.latestUpdate),
          example: item.example === true,
        };
      })
      .filter(Boolean);

    return {
      schemaVersion: typeof src.schemaVersion === "number" ? src.schemaVersion : 1,
      clients,
    };
  }

  /* ---------- StashBase shared data persistence ---------- */

  const api = window.stashbase?.data;
  let raw = { schemaVersion: 1, clients: [] };
  let data = normalize(raw);
  let canSave = false;
  let saveError = "";
  let saving = false;
  let revision = 0;
  let savedRevision = 0;
  let saveTimer = 0;
  let queue = Promise.resolve();
  let toastKind = "";
  let view = "table";

  const snapshot = () => JSON.parse(JSON.stringify(raw));

  function enqueue(operation) {
    const task = queue.then(operation);
    queue = task.catch(() => {});
    return task;
  }

  function commit() {
    revision += 1;
    data = normalize(raw);
    if (canSave) {
      const snap = snapshot();
      enqueue(() => api.update(snap)).catch((error) => {
        saveError = `Couldn't save: ${error?.message || error}`;
        renderSaveState();
      });
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 700);
    }
    renderSaveState();
    render();
  }

  async function save() {
    clearTimeout(saveTimer);
    if (!canSave || saving || savedRevision === revision) return;
    const rev = revision;
    const snap = snapshot();
    saving = true;
    try {
      await enqueue(async () => {
        await api.update(snap);
        await api.save();
      });
      savedRevision = rev;
      saveError = "";
    } catch (error) {
      saveError = `Couldn't save: ${error?.message || error}`;
    } finally {
      saving = false;
      if (!saveError && savedRevision !== revision) {
        saveTimer = setTimeout(save, 700);
      }
      renderSaveState();
    }
  }

  function notify(message, kind) {
    toastKind = kind;
    $("#toast-text").textContent = message;
    $("#toast").classList.toggle("calm", kind === "preview");
    $("#retry").hidden = kind !== "save";
    $("#toast").hidden = false;
  }

  function hideToast() {
    toastKind = "";
    $("#toast").hidden = true;
  }

  function renderSaveState() {
    if (canSave && saveError) {
      notify(`${saveError}. Your changes are still on the page.`, "save");
    } else if (toastKind === "save") {
      hideToast();
    } else if (!canSave && revision === 1) {
      notify("Preview mode · changes won't be saved", "preview");
    }
  }

  /* ---------- Rendering ---------- */

  function statusSelectHtml(c) {
    const color = STATUS_COLOR[c.status] || "k-gray";
    const options = STATUSES.map(
      (s) => `<option value="${esc(s)}"${s === c.status ? " selected" : ""}>${esc(s)}</option>`
    ).join("");
    return `<span class="status-pill ${color}">
      <select class="status-select" data-client-at="${c.at}" aria-label="Status for ${esc(c.name)}">${options}</select>
      ${icon16("caret", "status-caret", 1.8)}
    </span>`;
  }

  function renderSay(hasExample) {
    const prompts = [
      hasExample && "Set me up.",
      "Write this week's update for [client] from these notes.",
      "Add a client: [client].",
    ].filter(Boolean);

    $("#say-bar").innerHTML = `<span aria-hidden="true">💬</span><span>Say in Chat</span>${prompts
      .map(
        (text) => `<button type="button" class="say-btn" data-copy-text="${esc(text)}" title="Click to copy">“${esc(text)}”</button>`
      )
      .join("")}`;
  }

  function renderSummary(clients) {
    const el = $("#summary-line");
    if (!clients.length) {
      el.textContent = "";
      return;
    }
    const counts = new Map();
    for (const c of clients) counts.set(c.status, (counts.get(c.status) || 0) + 1);
    const parts = [`${clients.length} ${clients.length === 1 ? "client" : "clients"}`];
    for (const s of ["Waiting approval", "Draft ready", "Not started", "Sent"]) {
      const n = counts.get(s);
      if (n) parts.push(`${n} ${s.toLowerCase()}`);
    }
    el.textContent = parts.join(" · ");
  }

  function clientPaths(c) {
    const idSeg = safeSegment(c.id);
    const updateSeg = safeSegment(c.latestUpdate);
    return {
      profileHref: idSeg ? `clients/${idSeg}/profile.md` : "",
      updateHref: idSeg && updateSeg ? `clients/${idSeg}/updates/${updateSeg}` : "",
      prompt: `Write this week's update for ${c.name} from these notes.`,
    };
  }

  function renderTable() {
    const el = $("#view-table");
    if (!data.clients.length) {
      el.innerHTML = `<p class="empty">No clients yet. Say <code>Set me up.</code> or <code>Add a client: [client].</code> in Chat.</p>`;
      return;
    }

    const rows = data.clients
      .map((c) => {
        const { profileHref, updateHref, prompt } = clientPaths(c);
        const styleTags = c.style
          .map((tag) => `<span class="tag k-gray">${esc(tag)}</span>`)
          .join("");
        const blocker = c.waitingOn
          ? `<span class="blocker-text"><span class="blocker-dot" aria-hidden="true"></span><span>${esc(c.waitingOn)}</span></span>`
          : '<span class="none-val">None</span>';

        return `<tr>
          <td>
            <span class="cell-client-name">${esc(c.name)}</span>
            ${c.contact ? `<span class="cell-client-contact">${esc(c.contact)}</span>` : ""}
          </td>
          <td>${c.channel ? `<span class="tag ${channelColor(c.channel)}">${esc(c.channel)}</span>` : '<span class="none-val">—</span>'}</td>
          <td>${styleTags ? `<div class="tags-row">${styleTags}</div>` : '<span class="none-val">—</span>'}</td>
          <td>
            ${statusSelectHtml(c)}
            ${c.lastUpdated ? `<span class="cell-date">${esc(formatDate(c.lastUpdated))}</span>` : ""}
          </td>
          <td>${blocker}</td>
          <td>
            <div class="open-cell">
              <div class="doc-links">
                ${updateHref ? `<a class="doc-link" href="${updateHref}">Latest update</a>` : '<span class="none-val">No draft</span>'}
                ${profileHref ? `<a class="doc-link muted" href="${profileHref}">Profile</a>` : ""}
              </div>
              <button type="button" class="row-copy-btn" data-copy-text="${esc(prompt)}" aria-label="Copy weekly update prompt for ${esc(c.name)}" title="Copy weekly update prompt for ${esc(c.name)}">
                ${icon24("copy", "i", 1.8)}
              </button>
            </div>
          </td>
        </tr>`;
      })
      .join("");

    el.innerHTML = `<div class="tbl-scroll"><table class="db">
      <caption class="sr-only">Client updates status and blockers</caption>
      <thead>
        <tr>
          <th scope="col">Client</th>
          <th scope="col">Channel</th>
          <th scope="col">Preferences</th>
          <th scope="col">Status</th>
          <th scope="col">Waiting on client</th>
          <th scope="col">Files</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table></div>`;
  }

  function renderCards() {
    const el = $("#view-cards");
    if (!data.clients.length) {
      el.innerHTML = `<p class="empty">No clients yet. Say <code>Set me up.</code> or <code>Add a client: [client].</code> in Chat.</p>`;
      return;
    }

    const cards = data.clients
      .map((c) => {
        const { profileHref, updateHref, prompt } = clientPaths(c);
        const styleTags = c.style
          .map((tag) => `<span class="tag k-gray">${esc(tag)}</span>`)
          .join("");
        const blockerText = c.waitingOn
          ? `<span class="blocker-text"><span class="blocker-dot" aria-hidden="true"></span><span>${esc(c.waitingOn)}</span></span>`
          : '<span class="none-val">None</span>';

        return `<article class="g-card">
          <div class="g-head">
            <div>
              <h3 class="g-title">${esc(c.name)}</h3>
              ${c.contact ? `<p class="g-sub">${esc(c.contact)}</p>` : ""}
            </div>
            ${c.channel ? `<span class="tag ${channelColor(c.channel)}">${esc(c.channel)}</span>` : ""}
          </div>

          ${styleTags ? `<div class="tags-row">${styleTags}</div>` : ""}

          <div class="g-meta">
            ${statusSelectHtml(c)}
            <span class="g-date">${c.lastUpdated ? esc(formatDate(c.lastUpdated)) : "No updates yet"}</span>
          </div>

          <p class="g-blocker">
            <span class="g-blocker-label">Waiting on client</span>
            ${blockerText}
          </p>

          <div class="g-foot">
            <div class="doc-links">
              ${updateHref ? `<a class="doc-link" href="${updateHref}">Latest update</a>` : '<span class="none-val">No draft</span>'}
              ${profileHref ? `<a class="doc-link muted" href="${profileHref}">Profile</a>` : ""}
            </div>
            <button type="button" class="row-copy-btn" data-copy-text="${esc(prompt)}" aria-label="Copy weekly update prompt for ${esc(c.name)}" title="Copy weekly update prompt for ${esc(c.name)}">
              ${icon24("copy", "i", 1.8)}
            </button>
          </div>
        </article>`;
      })
      .join("");

    el.innerHTML = `<div class="gallery">${cards}</div>`;
  }

  function render() {
    const hasExample = data.clients.some((c) => c.example);
    renderSay(hasExample);
    $("#example-callout").hidden = !hasExample;
    const setupRow = $("#howto-setup-row");
    if (setupRow) setupRow.hidden = data.clients.length > 0 && !hasExample;
    renderSummary(data.clients);

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.view === view));
    });
    $("#view-table").hidden = view !== "table";
    $("#view-cards").hidden = view !== "cards";

    renderTable();
    renderCards();
  }

  /* ---------- Interactive status updates & view tabs ---------- */

  document.addEventListener("change", (event) => {
    const select = event.target.closest("select[data-client-at]");
    if (!select) return;
    const at = Number(select.dataset.clientAt);
    const nextStatus = select.value;
    if (!STATUSES.includes(nextStatus)) return;
    const entry = arr(raw.clients)[at];
    if (!isObj(entry) || entry.status === nextStatus) return;
    entry.status = nextStatus;
    commit();
  });

  /* ---------- Copy feedback (one clean click everywhere) ---------- */

  const copyTimers = new WeakMap();

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy") === true;
    } catch {
      return false;
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  async function copyFromButton(button, text) {
    const value = str(text);
    if (!value) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      } else {
        ok = legacyCopy(value);
      }
    } catch {
      ok = legacyCopy(value);
    }

    if (!ok) {
      notify("Couldn't copy automatically. Select the prompt text to copy.", "preview");
      return;
    }

    clearTimeout(copyTimers.get(button));
    button.setAttribute("data-copied", "");

    const mark = button.querySelector(".copy-mark");
    const isIconBtn = button.classList.contains("row-copy-btn");
    if (mark) mark.textContent = "Copied";
    if (isIconBtn) button.innerHTML = icon24("check", "i", 2);

    copyTimers.set(
      button,
      setTimeout(() => {
        button.removeAttribute("data-copied");
        if (mark) mark.textContent = "Copy";
        if (isIconBtn) button.innerHTML = icon24("copy", "i", 1.8);
      }, 1500)
    );
  }

  document.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-view]");
    if (tab) {
      view = tab.dataset.view;
      render();
      return;
    }
    const copyBtn = event.target.closest("[data-copy-text]");
    if (copyBtn) {
      copyFromButton(copyBtn, copyBtn.dataset.copyText);
    }
  });

  /* ---------- Host theme sync, error handling, and bootstrap ---------- */

  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.data?.type !== "stashbase-theme") return;
    if (event.data.theme === "light" || event.data.theme === "dark") {
      document.documentElement.dataset.theme = event.data.theme;
    }
  });

  const lineOf = (stack) => /:(\d+):\d+\)?\s*$/m.exec(String(stack || "").split("\n")[1] || "")?.[1];
  addEventListener("error", (event) => {
    if (/ResizeObserver loop/i.test(event.message || "")) return;
    const line = event.lineno || lineOf(event.error?.stack);
    notify(`Page error: ${event.message || "unknown error"}${line ? ` (line ${line})` : ""}`, "error");
  });
  addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    const line = lineOf(reason?.stack);
    notify(`Page error: ${reason?.message || reason}${line ? ` (line ${line})` : ""}`, "error");
  });

  $("#toast-close").addEventListener("click", hideToast);
  $("#retry").addEventListener("click", () => {
    saveError = "";
    hideToast();
    save();
  });

  addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") save();
  });
  addEventListener("beforeunload", (event) => {
    if (canSave && (saving || savedRevision !== revision)) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  async function start() {
    document.querySelectorAll("[data-icon]").forEach((node) => {
      node.insertAdjacentHTML("afterbegin", icon16(node.dataset.icon, "i", 1.5));
    });
    document.querySelectorAll(".copy-mark").forEach((node) => {
      node.textContent = "Copy";
    });

    try {
      if (api && typeof api.load === "function") {
        raw = await api.load(DATA_PATH);
        canSave = typeof api.update === "function" && typeof api.save === "function";
      } else {
        try {
          const response = await fetch(DATA_PATH);
          if (response.ok) raw = await response.json();
        } catch {
          // Opened straight from disk without a server; render empty state.
        }
      }
    } catch (error) {
      notify(`Couldn't load the dashboard: ${error?.message || error}`, "error");
    }

    raw = isObj(raw) ? raw : { schemaVersion: 1, clients: [] };
    if (!Array.isArray(raw.clients)) raw.clients = [];
    data = normalize(raw);
    render();
  }

  start();
})();
