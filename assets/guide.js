(() => {
  "use strict";

  const status = document.getElementById("copy-status");
  const resets = new WeakMap();

  function selectText(element) {
    const selection = window.getSelection();
    if (!selection) return false;
    const range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
    return true;
  }

  function copySelection(element) {
    if (!selectText(element)) return false;
    try {
      // Keep this synchronous with the click for sandboxed document viewers.
      return document.execCommand("copy") === true;
    } catch {
      return false;
    }
  }

  function clipboardAllowed() {
    const policy = document.permissionsPolicy || document.featurePolicy;
    return Boolean(navigator.clipboard?.writeText) &&
      (!policy || policy.allowsFeature("clipboard-write"));
  }

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;
    button.hidden = false;

    button.addEventListener("click", async () => {
      clearTimeout(resets.get(button));
      button.disabled = true;
      let copied = copySelection(target);

      if (!copied && clipboardAllowed()) {
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
          copied = true;
        } catch {
          // Leave the exact instruction selected for manual copying.
        }
      }

      button.disabled = false;
      if (copied) {
        window.getSelection()?.removeAllRanges();
        button.dataset.copied = "true";
        button.title = "Copied";
        status.textContent = "Copied. Paste it into Chat.";
        resets.set(button, setTimeout(() => {
          delete button.dataset.copied;
          button.title = "Copy prompt";
        }, 1800));
      } else {
        selectText(target);
        delete button.dataset.copied;
        button.title = "Copy prompt";
        const key = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘C" : "Ctrl+C";
        status.textContent = "Text selected. Press " + key + " to copy, then paste it into Chat.";
      }
    });
  });

  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.data?.type !== "stashbase-theme") return;
    if (event.data.theme === "light" || event.data.theme === "dark") {
      document.documentElement.dataset.theme = event.data.theme;
    }
  });
})();
