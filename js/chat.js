/**
 * Floating RAG Assistant Widget for Rennan Cavalcante Raffaele, PhD.
 * Connects to Vercel Serverless /api/chat with 3-language support (PT-PT, PT-BR, EN).
 */
(function () {
  const history = [];
  let isOpen = false;
  let isSending = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatReplyHtml(text) {
    return escapeHtml(text).replace(/\n/g, "<br>");
  }

  function getChatCopy() {
    const data = window.PortfolioI18n.getLocaleData();
    return data.chat;
  }

  function renderMessages() {
    const list = document.getElementById("chatMessages");
    const starters = document.getElementById("chatStarters");
    if (!list) return;

    const copy = getChatCopy();
    const introHtml = `
      <div class="chat-msg chat-msg-assistant">
        <p>${escapeHtml(copy.greeting)}</p>
      </div>
    `;

    const turnsHtml = history
      .map(
        (m) => `
        <div class="chat-msg ${m.role === "user" ? "chat-msg-user" : "chat-msg-assistant"}">
          <p>${formatReplyHtml(m.text)}</p>
        </div>
      `
      )
      .join("");

    const typingHtml = isSending
      ? `<div class="chat-msg chat-msg-assistant chat-msg-loading"><p>${escapeHtml(copy.thinking)}</p></div>`
      : "";

    list.innerHTML = introHtml + turnsHtml + typingHtml;
    list.scrollTop = list.scrollHeight;

    if (starters) {
      if (history.length === 0 && Array.isArray(copy.starters)) {
        starters.style.display = "flex";
        starters.innerHTML = copy.starters
          .map(
            (q) =>
              `<button type="button" class="chat-starter-btn" data-starter="${escapeHtml(q)}">${escapeHtml(q)}</button>`
          )
          .join("");
        starters.querySelectorAll("[data-starter]").forEach((btn) => {
          btn.addEventListener("click", () => {
            sendMessage(btn.getAttribute("data-starter"));
          });
        });
      } else {
        starters.style.display = "none";
      }
    }
  }

  function setOpen(next) {
    const panel = document.getElementById("chatPanel");
    const toggle = document.getElementById("chatToggleBtn");
    if (!panel || !toggle) return;

    isOpen = next;
    panel.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
      renderMessages();
      const input = document.getElementById("chatInput");
      if (input) setTimeout(() => input.focus(), 80);
    }
  }

  async function sendMessage(rawText) {
    const text = String(rawText || "").trim();
    if (!text || isSending) return;

    const input = document.getElementById("chatInput");
    const sendBtn = document.getElementById("chatSendBtn");
    if (input) input.value = "";

    const priorHistory = history.slice(-6);
    history.push({ role: "user", text });
    isSending = true;
    if (sendBtn) sendBtn.disabled = true;
    renderMessages();

    const copy = getChatCopy();
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          locale: window.PortfolioI18n.current,
          history: priorHistory
        })
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload || !payload.reply) {
        throw new Error(payload?.error || "Chat unavailable");
      }

      history.push({ role: "assistant", text: payload.reply });
    } catch (_) {
      history.push({ role: "assistant", text: copy.errorFallback });
    } finally {
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
      renderMessages();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("chatToggleBtn");
    const closeBtn = document.getElementById("chatCloseBtn");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");

    if (toggle) {
      toggle.addEventListener("click", () => setOpen(!isOpen));
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (input) sendMessage(input.value);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) setOpen(false);
    });

    if (window.PortfolioI18n) {
      window.PortfolioI18n.onChange(() => {
        renderMessages();
      });
    }

    renderMessages();
  });
})();
