/**
 * =============================================================================
 * AVINABA MAITY // GLOBAL CLIENT CONCIERGE WIDGET (concierge.js)
 * =============================================================================
 * Zero-dependency, self-injecting floating Quick-Ask widget.
 * Drop `<script src="concierge.js" defer></script>` before `</body>` on any
 * page of your portfolio to automatically mount the widget with scoped styles,
 * page-aware greetings, instant client FAQ answers, and one-click email copy.
 */
(function () {
  "use strict";

  const EMAIL = "avinaba.maity0@gmail.com";
  const FIVERR_URL = "https://www.fiverr.com/s/L3vgPRa";
  const GITHUB_URL = "https://github.com/devil-monarch";
  const CV_URL = "avinaba_maity_cv.pdf";

  /**
   * Safely copy text using execCommand('copy') for maximum browser/iFrame support.
   */
  function copyTextSafe(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (onDone) onDone(true);
    } catch (err) {
      if (onDone) onDone(false);
    }
  }

  /**
   * Detect the current portfolio page to tailor the greeting & suggested chips.
   */
  function getPageContext() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("discord-bots")) {
      return {
        greeting: "Looking for a custom Python Discord bot? Ask about pricing, 24/7 Render hosting, slash commands, or jump into the Live Bot Demo!",
        primaryAction: { label: "Try Live Bot Demo →", href: "studio.html#bot-demo" },
        chips: [
          { q: "How much for a Discord bot?", label: "Bot pricing?" },
          { q: "Can you host it 24/7?", label: "24/7 hosting?" },
          { q: "How do I pay?", label: "How do I pay?" },
          { q: "How fast is delivery?", label: "Delivery time?" }
        ]
      };
    }
    if (path.includes("web-scraping")) {
      return {
        greeting: "Need structured data from a website? Ask about Excel/CSV/Google Sheets exports, dynamic JS scraping, or estimate your project cost.",
        primaryAction: { label: "Estimate Scraper Quote →", href: "studio.html#estimator" },
        chips: [
          { q: "How much does web scraping cost?", label: "Scraping cost?" },
          { q: "Can you scrape JavaScript sites?", label: "Dynamic sites?" },
          { q: "How do I pay?", label: "How do I pay?" },
          { q: "How fast is delivery?", label: "Delivery time?" }
        ]
      };
    }
    if (path.includes("ui-ux")) {
      return {
        greeting: "Exploring UI/UX prototyping? Ask about Figma deliverables, screen tiers, developer handoff, or calculate a custom scope!",
        primaryAction: { label: "Instant Quote Estimator →", href: "studio.html#estimator" },
        chips: [
          { q: "What's included in Figma UI/UX?", label: "Figma deliverables?" },
          { q: "How do I pay?", label: "How do I pay?" },
          { q: "How fast is delivery?", label: "Delivery time?" },
          { q: "How much for a Discord bot?", label: "Discord bots?" }
        ]
      };
    }
    if (path.includes("games")) {
      return {
        greeting: "Welcome to the Crimson Arcade! Want a custom HTML5/Three.js web game, or looking to hire Avinaba for a Discord bot, scraper, or UI/UX?",
        primaryAction: { label: "Open Quote Estimator →", href: "studio.html#estimator" },
        chips: [
          { q: "Can you build a custom web game?", label: "Custom web game?" },
          { q: "How much for a Discord bot?", label: "Discord bots?" },
          { q: "Where can I download Avinaba's CV?", label: "Download CV" },
          { q: "How do I contact Avinaba?", label: "Contact / Hire" }
        ]
      };
    }
    if (path.includes("studio")) {
      return {
        greeting: "Using the Client Studio? Tap any quick question below if you need help picking a package, currency (USD/INR), or hosting option.",
        primaryAction: { label: "Copy Email", copyEmail: true },
        chips: [
          { q: "How do I pay?", label: "Payment options?" },
          { q: "Can you host it 24/7?", label: "24/7 hosting?" },
          { q: "How fast is delivery?", label: "Delivery time?" },
          { q: "Where can I download Avinaba's CV?", label: "Download CV" }
        ]
      };
    }
    return {
      greeting: "Hi! I'm Avinaba's Quick-Ask Concierge. Tap any question below for instant answers on Discord bots, web scraping, Figma UI/UX, or hiring!",
      primaryAction: { label: "Instant Quote Estimator →", href: "studio.html#estimator" },
      chips: [
        { q: "How much for a Discord bot?", label: "Discord bot pricing?" },
        { q: "Can you host it 24/7?", label: "24/7 hosting?" },
        { q: "How do I pay?", label: "How do I pay?" },
        { q: "What's included in Figma UI/UX?", label: "Figma UI/UX?" },
        { q: "How fast is delivery?", label: "Delivery time?" }
      ]
    };
  }

  /**
   * Keyword-aware response engine for common freelance & recruiter inquiries.
   */
  function getConciergeReply(query) {
    const q = query.toLowerCase();

    if (q.includes("bot") || q.includes("discord")) {
      return {
        text: "Custom Python Discord bots start at $30 (Basic: 5 slash commands), $60 (Standard: tickets, moderation, SQLite + 24/7 hosting), and $100+ for full server automation suites.",
        actions: [
          { label: "Try Live Bot Demo →", href: "studio.html#bot-demo" },
          { label: "Estimate Bot Cost →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("host") || q.includes("24/7") || q.includes("render") || q.includes("uptime")) {
      return {
        text: "Yes! Lightweight bots are deployed 24/7 on Render with an HTTP keep-alive endpoint and UptimeRobot monitoring ($0/month hosting). For high-traffic servers, I also deploy to VPS or Railway.",
        actions: [
          { label: "Open Quote Estimator →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("pay") || q.includes("fiverr") || q.includes("upi") || q.includes("inr") || q.includes("usd") || q.includes("price") || q.includes("cost")) {
      return {
        text: "You can order securely via Fiverr (escrow protected) or directly via email with USD ($) or INR (₹) invoicing. Toggle USD/INR anytime inside the Quote Estimator!",
        actions: [
          { label: "Order on Fiverr ↗", href: FIVERR_URL, external: true },
          { label: "Estimate in USD / INR →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("figma") || q.includes("ui") || q.includes("ux") || q.includes("design") || q.includes("deliverable")) {
      return {
        text: "UI/UX tiers start at $25 (3 screens + organized Figma file) and $55 (up to 8 screens, clickable prototype, reusable style guide, and developer-ready spacing & CSS tokens).",
        actions: [
          { label: "Try UI/UX Playground →", href: "ui-ux.html" },
          { label: "Estimate Design Scope →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("scrap") || q.includes("data") || q.includes("excel") || q.includes("sheet") || q.includes("dynamic") || q.includes("javascript") || q.includes("playwright")) {
      return {
        text: "Python web scrapers start at $30 for static sites (Excel/CSV/JSON) and $60 for dynamic JavaScript pages powered by Playwright + Pandas with reusable Python source code.",
        actions: [
          { label: "View Scraping Page →", href: "web-scraping.html" },
          { label: "Get Instant Quote →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("game") || q.includes("arcade") || q.includes("three") || q.includes("canvas")) {
      return {
        text: "Yes! I build single-file responsive HTML5 Canvas & Three.js web prototypes and mini-games with mobile touch + keyboard controls and procedural Web Audio.",
        actions: [
          { label: "Play 3 Games in Arcade →", href: "games.html" },
          { label: "Estimate Web Prototype →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("cv") || q.includes("resume") || q.includes("intern") || q.includes("hire") || q.includes("contact") || q.includes("email")) {
      return {
        text: "Avinaba is a B.Tech CSE (AI & ML) undergraduate available for freelance builds and remote internships. Download his CV or send a direct email anytime!",
        actions: [
          { label: "Download CV ↓", href: CV_URL, download: true },
          { label: "Email Avinaba →", href: "mailto:" + EMAIL + "?subject=Portfolio%20Inquiry" },
          { label: "Copy Email", copyEmail: true }
        ]
      };
    }

    if (q.includes("fast") || q.includes("time") || q.includes("deliver") || q.includes("long") || q.includes("rush")) {
      return {
        text: "Most Starter builds ship in 2–3 days and Standard packages in 4–5 days. Need it faster? Toggle Rush Priority (+25%) inside the Quote Estimator.",
        actions: [
          { label: "Calculate Timeline →", href: "studio.html#estimator" }
        ]
      };
    }

    return {
      text: "Great question! Build a custom scope & instant price range in 30 seconds using the Quote Estimator, explore GitHub, or email Avinaba directly (replies within 24h).",
      actions: [
        { label: "Quote Estimator →", href: "studio.html#estimator" },
        { label: "GitHub ↗", href: GITHUB_URL, external: true },
        { label: "Copy Email", copyEmail: true }
      ]
    };
  }

  /**
   * Inject scoped CSS once into <head> so the widget looks identical on every page.
   */
  function injectStyles() {
    if (document.getElementById("am-concierge-styles")) return;
    const style = document.createElement("style");
    style.id = "am-concierge-styles";
    style.textContent = `
      .am-concierge-root {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 9999;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        line-height: 1.4;
      }
      .am-concierge-root * {
        box-sizing: border-box;
      }
      .am-concierge-fab {
        display: inline-flex;
        align-items: center;
        gap: 0.58rem;
        padding: 0.76rem 1.15rem;
        border-radius: 999px;
        border: 1px solid rgba(254, 202, 202, 0.35);
        background: linear-gradient(135deg, #b91c1c, #dc2626 55%, #ef4444);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.84rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        cursor: pointer;
        box-shadow: 0 14px 34px rgba(220, 38, 38, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      .am-concierge-fab:hover {
        transform: translateY(-2px);
        box-shadow: 0 18px 40px rgba(220, 38, 38, 0.62);
      }
      .am-concierge-pulse {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 10px #34d399;
        flex-shrink: 0;
      }
      .am-concierge-panel {
        position: absolute;
        right: 0;
        bottom: 60px;
        width: min(370px, calc(100vw - 28px));
        background: rgba(10, 11, 18, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-top: 1px solid rgba(239, 68, 68, 0.58);
        border-radius: 22px;
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.82), 0 0 40px rgba(220, 38, 38, 0.16);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        overflow: hidden;
        display: none;
        flex-direction: column;
      }
      .am-concierge-panel.open {
        display: flex;
        animation: amConciergePop 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes amConciergePop {
        from { opacity: 0; transform: translateY(12px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .am-concierge-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.92rem 1.05rem;
        background: linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(15, 17, 26, 0.95));
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .am-concierge-id {
        display: flex;
        align-items: center;
        gap: 0.65rem;
      }
      .am-concierge-avatar {
        width: 34px;
        height: 34px;
        border-radius: 11px;
        background: linear-gradient(135deg, #dc2626, #991b1b);
        border: 1px solid rgba(254, 202, 202, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.76rem;
        font-weight: 800;
        color: #ffffff;
      }
      .am-concierge-name {
        font-size: 0.88rem;
        font-weight: 800;
        color: #ffffff;
        line-height: 1.15;
      }
      .am-concierge-status {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.64rem;
        color: #6ee7b7;
      }
      .am-concierge-close {
        width: 30px;
        height: 30px;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #cbd5e1;
        font-size: 1rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .am-concierge-close:hover {
        background: rgba(220, 38, 38, 0.25);
        color: #ffffff;
      }
      .am-concierge-log {
        padding: 0.92rem 1rem;
        max-height: 255px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
      }
      .am-c-msg {
        max-width: 90%;
        padding: 0.68rem 0.85rem;
        border-radius: 14px;
        font-size: 0.8rem;
        line-height: 1.48;
      }
      .am-c-msg.bot {
        align-self: flex-start;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.09);
        color: #e2e8f0;
        border-bottom-left-radius: 4px;
      }
      .am-c-msg.user {
        align-self: flex-end;
        background: linear-gradient(135deg, #dc2626, #b91c1c);
        color: #ffffff;
        border-bottom-right-radius: 4px;
        font-weight: 500;
      }
      .am-c-msg-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
        margin-top: 0.55rem;
      }
      .am-c-action-link {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        padding: 0.34rem 0.68rem;
        border-radius: 999px;
        background: rgba(220, 38, 38, 0.22);
        border: 1px solid rgba(239, 68, 68, 0.5);
        color: #fecaca;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.67rem;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .am-c-action-link:hover {
        background: #dc2626;
        color: #ffffff;
      }
      .am-concierge-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        padding: 0.6rem 0.9rem;
        border-top: 1px solid rgba(255, 255, 255, 0.07);
        background: rgba(255, 255, 255, 0.02);
      }
      .am-c-chip {
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: rgba(255, 255, 255, 0.04);
        color: #cbd5e1;
        font-family: inherit;
        font-size: 0.71rem;
        padding: 0.34rem 0.65rem;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .am-c-chip:hover {
        border-color: #ef4444;
        background: rgba(220, 38, 38, 0.18);
        color: #ffffff;
      }
      .am-concierge-form {
        display: flex;
        gap: 0.45rem;
        padding: 0.7rem 0.9rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #07080e;
      }
      .am-concierge-input {
        flex: 1;
        min-width: 0;
        padding: 0.55rem 0.82rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.05);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.78rem;
        outline: none;
      }
      .am-concierge-input:focus {
        border-color: #ef4444;
      }
      .am-concierge-send {
        padding: 0.55rem 0.95rem;
        border-radius: 999px;
        border: none;
        background: #dc2626;
        color: #ffffff;
        font-family: inherit;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
      }
      .am-concierge-send:hover {
        background: #ef4444;
      }
      @media (max-width: 520px) {
        .am-concierge-root {
          right: 14px;
          bottom: 14px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Build and mount the Floating Client Concierge DOM and attach all interactions.
   */
  function mountConcierge() {
    try {
      // Prevent duplicate mounting if already present on the page
      if (document.getElementById("amConciergeRoot") || document.getElementById("conciergeRoot")) {
        return;
      }

      injectStyles();
      const ctx = getPageContext();

      const root = document.createElement("div");
      root.className = "am-concierge-root";
      root.id = "amConciergeRoot";

      root.innerHTML = `
        <div class="am-concierge-panel" id="amConciergePanel" role="dialog" aria-label="Client Concierge Quick-Ask">
          <div class="am-concierge-head">
            <div class="am-concierge-id">
              <div class="am-concierge-avatar">AM</div>
              <div>
                <div class="am-concierge-name">Client Concierge</div>
                <div class="am-concierge-status">● Instant Answers • Replies &lt;24h</div>
              </div>
            </div>
            <button type="button" class="am-concierge-close" id="amConciergeClose" aria-label="Close concierge">×</button>
          </div>
          <div class="am-concierge-log" id="amConciergeLog"></div>
          <div class="am-concierge-chips" id="amConciergeChips"></div>
          <form class="am-concierge-form" id="amConciergeForm">
            <input type="text" class="am-concierge-input" id="amConciergeInput" placeholder="Ask about pricing, bots, Figma..." autocomplete="off" />
            <button type="submit" class="am-concierge-send">Ask</button>
          </form>
        </div>
        <button type="button" class="am-concierge-fab" id="amConciergeFab" aria-expanded="false" aria-controls="amConciergePanel">
          <span class="am-concierge-pulse" aria-hidden="true"></span>
          <span>Quick Ask</span>
        </button>
      `;

      document.body.appendChild(root);

      const panel = document.getElementById("amConciergePanel");
      const fab = document.getElementById("amConciergeFab");
      const closeBtn = document.getElementById("amConciergeClose");
      const log = document.getElementById("amConciergeLog");
      const chipsWrap = document.getElementById("amConciergeChips");
      const form = document.getElementById("amConciergeForm");
      const input = document.getElementById("amConciergeInput");

      function addMsg(role, text, actions) {
        const bubble = document.createElement("div");
        bubble.className = "am-c-msg " + role;
        const p = document.createElement("div");
        p.textContent = text;
        bubble.appendChild(p);

        if (actions && actions.length) {
          const row = document.createElement("div");
          row.className = "am-c-msg-links";
          actions.forEach((act) => {
            if (act.copyEmail) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "am-c-action-link";
              btn.textContent = act.label;
              btn.addEventListener("click", () => {
                copyTextSafe(EMAIL, () => {
                  btn.textContent = "Copied Email ✓";
                });
              });
              row.appendChild(btn);
            } else {
              const a = document.createElement("a");
              a.className = "am-c-action-link";
              a.href = act.href;
              a.textContent = act.label;
              if (act.download) a.setAttribute("download", "");
              if (act.external) {
                a.target = "_blank";
                a.rel = "noopener noreferrer";
              }
              row.appendChild(a);
            }
          });
          bubble.appendChild(row);
        }

        log.appendChild(bubble);
        log.scrollTop = log.scrollHeight;
      }

      function handleAsk(raw) {
        const clean = (raw || "").trim();
        if (!clean) return;
        addMsg("user", clean);
        const reply = getConciergeReply(clean);
        setTimeout(() => {
          addMsg("bot", reply.text, reply.actions);
        }, 150);
      }

      function setOpen(open) {
        panel.classList.toggle("open", open);
        fab.setAttribute("aria-expanded", String(open));
      }

      // Render page-aware quick-ask chips
      ctx.chips.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "am-c-chip";
        btn.textContent = item.label;
        btn.addEventListener("click", () => handleAsk(item.q));
        chipsWrap.appendChild(btn);
      });

      fab.addEventListener("click", () => setOpen(!panel.classList.contains("open")));
      closeBtn.addEventListener("click", () => setOpen(false));

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = "";
        handleAsk(val);
      });

      // Close cleanly on Escape key or clicking outside the widget
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && panel.classList.contains("open")) {
          setOpen(false);
        }
      });
      document.addEventListener("click", (e) => {
        if (panel.classList.contains("open") && !root.contains(e.target)) {
          setOpen(false);
        }
      });

      // Seed initial tailored greeting
      addMsg("bot", ctx.greeting, [ctx.primaryAction]);
    } catch (err) {
      console.error("Client Concierge initialization error:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountConcierge);
  } else {
    mountConcierge();
  }
})();
