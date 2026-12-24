/**
 * =============================================================================
 * AVINABA MAITY // GLOBAL CLIENT CONCIERGE + LINUX TERMINAL MODE (concierge.js)
 * =============================================================================
 * Zero-dependency, self-injecting global floating toolbar featuring:
 *  1. Live Kolkata (IST) Availability vs. Visitor Local Time
 *  2. Smart Page-Aware Client Concierge with 1-click `.ics` Discovery Call Invite
 *  3. Interactive Linux Terminal Mode (`>_ CLI` button or `Alt + T`)
 */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const EMAIL = "avinaba.maity0@gmail.com";
  const FIVERR_URL = "https://www.fiverr.com/devilmonarch";
  const GITHUB_URL = "https://github.com/devil-monarch";
  const LINKEDIN_URL = "https://www.linkedin.com/in/avinaba-maity-251b7735a";
  const CV_URL = "avinaba_maity_cv.pdf";

  /**
   * Auto-enable Installable PWA (Manifest + Service Worker) across every page.
   */
  let deferredInstallPrompt = null;
  function initPWA() {
    try {
      if (document.head && !document.querySelector('link[rel="manifest"]')) {
        const link = document.createElement("link");
        link.rel = "manifest";
        link.href = "manifest.json";
        document.head.appendChild(link);
      }
      if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      }
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
      });
    } catch (_err) {}
  }

  /**
   * Safely copy text to clipboard using Clipboard API with a textarea fallback.
   */
  function copyTextSafe(text, onDone) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          () => { if (onDone) onDone(true); },
          () => fallbackCopy(text, onDone)
        );
        return;
      }
      fallbackCopy(text, onDone);
    } catch (_err) {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (onDone) onDone(Boolean(ok));
    } catch (_err) {
      if (onDone) onDone(false);
    }
  }

  /**
   * Compute live Kolkata (IST) time, visitor local time, and online status.
   * Online window: 09:00 – 23:00 IST.
   */
  function getKolkataStatus() {
    try {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(now);

      const istHourStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: false
      }).format(now);
      const parsedHour = parseInt(istHourStr.replace(/\D/g, ""), 10);
      const istHour24 = Number.isNaN(parsedHour) ? 12 : parsedHour % 24;

      const localTime = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(now);

      const isOnline = istHour24 >= 9 && istHour24 < 23;
      return {
        isOnline,
        istTime,
        localTime,
        badgeText: isOnline
          ? `Online • Kolkata ${istTime} IST (Fast Reply)`
          : `Off-Hours • Kolkata ${istTime} IST (Replies Tomorrow)`,
        subText: `Kolkata: ${istTime} IST  |  Your Time: ${localTime}`
      };
    } catch (_err) {
      return {
        isOnline: true,
        istTime: "IST",
        localTime: "Local",
        badgeText: "Kolkata (IST) • Replies <24h",
        subText: "Remote Worldwide • Fast Turnaround"
      };
    }
  }

  /**
   * Generate & download a valid RFC-5545 `.ics` Discovery Call calendar invite
   * scheduled for tomorrow at 18:00 IST (12:30 UTC).
   */
  function downloadDiscoveryCallICS() {
    try {
      if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) {
        return false;
      }
      const target = new Date(Date.now() + 24 * 60 * 60 * 1000);
      const yyyy = target.getUTCFullYear();
      const mm = String(target.getUTCMonth() + 1).padStart(2, "0");
      const dd = String(target.getUTCDate()).padStart(2, "0");
      const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Avinaba Maity//Portfolio Discovery Call//EN",
        "BEGIN:VEVENT",
        `UID:avinaba-call-${Date.now()}@devil-monarch.github.io`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${yyyy}${mm}${dd}T123000Z`,
        `DTEND:${yyyy}${mm}${dd}T130000Z`,
        "SUMMARY:Project Discovery Call — Avinaba Maity",
        "DESCRIPTION:15-30 min scope & quote chat (Discord Bots / Web Scraping / Figma UI/UX / AI-ML). Confirm or reschedule anytime via avinaba.maity0@gmail.com.",
        "LOCATION:Google Meet / Discord (Link sent via email)",
        "ORGANIZER;CN=Avinaba Maity:mailto:avinaba.maity0@gmail.com",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "avinaba-maity-discovery-call.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    } catch (_err) {
      return false;
    }
  }

  /**
   * Return tailored greeting, primary CTA, and quick-ask chips per page.
   */
  function getPageContext() {
    const path = (window.location.pathname || "").toLowerCase();

    if (path.includes("systems-lab")) {
      return {
        greeting: "Testing the OS & Systems Lab? Inspect CPU scheduling (FCFS, SJF, SRTF, Round Robin) or Virtual Memory Paging, grab Avinaba's CV, or jump to the AI & ML Lab!",
        primaryAction: { label: "Open AI & ML Lab →", href: "ai-lab.html" },
        chips: [
          { q: "Where can I download Avinaba's CV?", label: "Download CV" },
          { q: "Tell me about the AI & ML Lab", label: "AI & ML Lab" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" },
          { q: "What timezone is Avinaba in?", label: "IST Availability?" }
        ]
      };
    }

    if (path.includes("ai-lab")) {
      return {
        greeting: "Exploring the AI & ML Mini-Lab? Ask about Avinaba's B.Tech CSE (AI & ML) work, download his CV, or book a quick discovery call!",
        primaryAction: { label: "Book Call (.ics) ↓", downloadIcs: true },
        chips: [
          { q: "Where can I download Avinaba's CV?", label: "Download CV" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" },
          { q: "How much for a Discord bot?", label: "Discord bots?" },
          { q: "What timezone is Avinaba in?", label: "IST Availability?" }
        ]
      };
    }

    if (path.includes("discord-bots")) {
      return {
        greeting: "Looking to build a custom Python Discord bot? Ask about pricing, 24/7 Render hosting, or test the live interactive bot demo!",
        primaryAction: { label: "Try Live Bot Demo →", href: "studio.html#bot-demo" },
        chips: [
          { q: "How much for a Discord bot?", label: "Bot pricing?" },
          { q: "Can you host it 24/7?", label: "24/7 hosting?" },
          { q: "How do I pay?", label: "Payments?" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
        ]
      };
    }

    if (path.includes("web-scraping")) {
      return {
        greeting: "Need clean CSV, Excel, JSON, or Google Sheets data from a website? Ask about dynamic JS scraping, Playwright, or get an instant quote!",
        primaryAction: { label: "Estimate Scraper Quote →", href: "studio.html#estimator" },
        chips: [
          { q: "How much does web scraping cost?", label: "Scraping cost?" },
          { q: "Can you scrape dynamic JS sites?", label: "Dynamic sites?" },
          { q: "How do I pay?", label: "Payments?" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
        ]
      };
    }

    if (path.includes("ui-ux")) {
      return {
        greeting: "Exploring Figma UI/UX prototyping? Ask about screen packages, design-system deliverables, or calculate a custom estimate!",
        primaryAction: { label: "Estimate Design Scope →", href: "studio.html#estimator" },
        chips: [
          { q: "What Figma deliverables do I get?", label: "Figma deliverables?" },
          { q: "How fast is delivery?", label: "Turnaround?" },
          { q: "How do I pay?", label: "Payments?" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
        ]
      };
    }

    if (path.includes("studio")) {
      return {
        greeting: "Welcome to the Client Studio! Use the Quote Estimator above, test /music or /ticket in the Discord simulator, or ask me anything.",
        primaryAction: { label: "Book Call (.ics) ↓", downloadIcs: true },
        chips: [
          { q: "How do I pay?", label: "Payments?" },
          { q: "Can you host it 24/7?", label: "24/7 hosting?" },
          { q: "What timezone is Avinaba in?", label: "IST Availability?" },
          { q: "Where can I download Avinaba's CV?", label: "Download CV" }
        ]
      };
    }

    if (path.includes("games")) {
      return {
        greeting: "Welcome to the Crimson Arcade! Need a custom browser game, interactive prototype, or Python automation? Ask away!",
        primaryAction: { label: "Open Quote Estimator →", href: "studio.html#estimator" },
        chips: [
          { q: "Can you build a custom web prototype?", label: "Web prototypes?" },
          { q: "How much for a Discord bot?", label: "Discord bots?" },
          { q: "Tell me about the AI & ML Lab", label: "AI & ML Lab" },
          { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
        ]
      };
    }

    return {
      greeting: "Hi! I'm Avinaba's Client Concierge. Ask about Discord bots, web scraping, Figma UI/UX, live Kolkata (IST) availability, or book a call!",
      primaryAction: { label: "Open Quote Estimator →", href: "studio.html#estimator" },
      chips: [
        { q: "How much for a Discord bot?", label: "Discord bot price?" },
        { q: "Can you host it 24/7?", label: "24/7 hosting?" },
        { q: "How do I pay?", label: "How to pay?" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
  }

  /**
   * Keyword-aware instant FAQ responder with direct action buttons.
   */
  function getConciergeReply(query) {
    const q = (query || "").toLowerCase();

    if (q.includes("call") || q.includes("meet") || q.includes("book") || q.includes("schedule") || q.includes("ics")) {
      return {
        text: "Let's talk! Download a 1-click Discovery Call calendar invite (.ics) for 6:00 PM IST, or send a direct email/Fiverr ping with your preferred time.",
        actions: [
          { label: "Download .ics Invite ↓", downloadIcs: true },
          { label: "Direct Email Ping →", href: "mailto:" + EMAIL + "?subject=Discovery%20Call%20Request" },
          { label: "Ping on Fiverr ↗", href: FIVERR_URL, external: true }
        ]
      };
    }

    if (
      q.includes("timezone") ||
      q.includes("ist") ||
      q.includes("kolkata") ||
      q.includes("available") ||
      q.includes("online") ||
      (q.includes("time") && q.includes("zone"))
    ) {
      const st = getKolkataStatus();
      return {
        text: `Avinaba is based in Kolkata, India (${st.subText}). Active hours are 9:00 AM – 11:00 PM IST, working remotely with clients worldwide.`,
        actions: [
          { label: "Book Call (.ics) ↓", downloadIcs: true },
          { label: "Copy Email", copyEmail: true }
        ]
      };
    }

    if (q.includes("ai") || q.includes("ml") || q.includes("neural") || q.includes("lab") || q.includes("degree")) {
      return {
        text: "Avinaba is pursuing B.Tech CSE (AI & ML) at Techno India University (7.87 CGPA). Explore both his browser AI & ML Lab (Neural Net, A*, K-Means) and OS & Systems Lab (CPU Scheduler, Virtual Memory)!",
        actions: [
          { label: "Open AI & ML Lab →", href: "ai-lab.html" },
          { label: "Open Systems Lab →", href: "systems-lab.html" },
          { label: "Download CV ↓", href: CV_URL, download: true }
        ]
      };
    }

    if (q.includes("os") || q.includes("system") || q.includes("schedul") || q.includes("memory") || q.includes("paging") || q.includes("kernel")) {
      return {
        text: "Check out Avinaba's Interactive OS & Systems Lab featuring a live CPU Process Scheduler (FCFS, SJF, SRTF, Priority, Round Robin animated Gantt chart) and Virtual Memory Page Replacement (FIFO, LRU, Optimal)!",
        actions: [
          { label: "Open Systems Lab →", href: "systems-lab.html" },
          { label: "Download CV ↓", href: CV_URL, download: true }
        ]
      };
    }

    if (q.includes("host") || q.includes("24/7") || q.includes("render") || q.includes("uptime")) {
      return {
        text: "Yes! Lightweight bots are deployed on Render (Singapore region) with an HTTP keep-alive endpoint + UptimeRobot 5-minute monitoring at $0/month, or onto your VPS (Railway, DigitalOcean, Hetzner).",
        actions: [
          { label: "Inspect Architecture →", href: "discord-bots.html" },
          { label: "Estimate Bot Quote →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("bot") || q.includes("discord")) {
      return {
        text: "Custom Python (discord.py 2.4) bots start at $30 for Basic (5 slash commands), $60 for Standard (tickets, moderation, SQLite, 24/7 cloud deploy), and $100+ for full custom suites.",
        actions: [
          { label: "Try Live Bot Demo →", href: "studio.html#bot-demo" },
          { label: "Quote Estimator →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("scrap") || q.includes("data") || q.includes("csv") || q.includes("sheet") || q.includes("playwright") || q.includes("dynamic")) {
      return {
        text: "Web scraping starts at $30 for static sites (BeautifulSoup) and $60 for dynamic JavaScript sites (Playwright + Pandas cleaning), delivered as Excel, CSV, JSON, or Google Sheets.",
        actions: [
          { label: "Try Scraping Sandbox →", href: "web-scraping.html" },
          { label: "Estimate Scraper →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("ui") || q.includes("ux") || q.includes("figma") || q.includes("design") || q.includes("deliverable") || q.includes("prototype")) {
      return {
        text: "Figma UI/UX packages start at $25 (3 screens) and $55 (up to 8 screens + clickable prototype + reusable color/type style guide + dev-ready CSS tokens).",
        actions: [
          { label: "UI/UX Playground →", href: "ui-ux.html" },
          { label: "Quote Estimator →", href: "studio.html#estimator" }
        ]
      };
    }

    if (q.includes("pay") || q.includes("fiverr") || q.includes("price") || q.includes("cost") || q.includes("inr") || q.includes("usd") || q.includes("quote")) {
      return {
        text: "You can order safely through Fiverr escrow (USD / card / PayPal) or pay directly for custom scopes in USD or INR. Use the interactive Quote Estimator to toggle USD ($) and INR (₹).",
        actions: [
          { label: "Open Quote Estimator →", href: "studio.html#estimator" },
          { label: "Order on Fiverr ↗", href: FIVERR_URL, external: true }
        ]
      };
    }

    if (q.includes("fast") || q.includes("turnaround") || q.includes("delivery") || q.includes("long")) {
      return {
        text: "Standard turnaround is 2–4 days for most bots, scrapers, and starter Figma prototypes, or 5–7 days for larger systems. Rush priority (+25%) is also available.",
        actions: [
          { label: "Calculate Timeline →", href: "studio.html#estimator" },
          { label: "Copy Email", copyEmail: true }
        ]
      };
    }

    if (q.includes("cv") || q.includes("resume") || q.includes("intern") || q.includes("hire") || q.includes("contact") || q.includes("email")) {
      return {
        text: `Avinaba is open to freelance builds and remote CSE (AI & ML) / Python internships! Grab his CV below or reach out at ${EMAIL}.`,
        actions: [
          { label: "Download CV ↓", href: CV_URL, download: true },
          { label: "Copy Email", copyEmail: true },
          { label: "LinkedIn ↗", href: LINKEDIN_URL, external: true }
        ]
      };
    }

    if (q.includes("game") || q.includes("arcade") || q.includes("drift") || q.includes("spindle") || q.includes("rush")) {
      return {
        text: "Check out the Crimson Arcade to play Crimson Drift (boss rush), Crimson Spindle (2D action-platformer), and Crimson Rush (3D endless runner) right in your browser!",
        actions: [
          { label: "Open Games Hub →", href: "games.html" },
          { label: "Quote Web Prototype →", href: "studio.html#estimator" }
        ]
      };
    }

    return {
      text: `Great question! You can estimate an exact budget & timeline in the Client Studio, download a Discovery Call invite (.ics), or email ${EMAIL} directly (replies within 24h).`,
      actions: [
        { label: "Quote Estimator →", href: "studio.html#estimator" },
        { label: "Book Call (.ics) ↓", downloadIcs: true },
        { label: "Copy Email", copyEmail: true }
      ]
    };
  }

  /**
   * Inject self-contained obsidian-and-crimson styles once into document.head.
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
        z-index: 9990;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.75rem;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      }
      .am-concierge-root * {
        box-sizing: border-box;
      }
      .am-fab-stack {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .am-cli-fab {
        display: inline-flex;
        align-items: center;
        gap: 0.42rem;
        padding: 0.74rem 0.98rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(10, 11, 18, 0.92);
        color: #e2e8f0;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
        transition: all 0.2s ease;
      }
      .am-cli-fab:hover {
        border-color: #ef4444;
        color: #ffffff;
        transform: translateY(-2px);
        background: rgba(220, 38, 38, 0.22);
      }
      .am-concierge-fab {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.74rem 1.15rem;
        border-radius: 999px;
        border: 1px solid rgba(239, 68, 68, 0.55);
        background: linear-gradient(135deg, #b91c1c, #dc2626 58%, #ef4444);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.82rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        cursor: pointer;
        box-shadow: 0 14px 34px rgba(220, 38, 38, 0.45), 0 6px 18px rgba(0, 0, 0, 0.55);
        transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
      }
      .am-concierge-fab:hover {
        transform: translateY(-2px);
        filter: brightness(1.07);
        box-shadow: 0 18px 40px rgba(220, 38, 38, 0.6);
      }
      .am-concierge-pulse {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 10px #34d399;
        flex-shrink: 0;
      }
      .am-concierge-pulse.offhours {
        background: #f59e0b;
        box-shadow: 0 0 10px #f59e0b;
      }
      .am-concierge-panel {
        width: min(375px, calc(100vw - 28px));
        background: rgba(10, 11, 18, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-top: 1px solid rgba(239, 68, 68, 0.65);
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.82), 0 0 40px rgba(220, 38, 38, 0.16);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        display: none;
        flex-direction: column;
        transform-origin: bottom right;
      }
      .am-concierge-panel.open {
        display: flex;
        animation: amPopIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes amPopIn {
        from { opacity: 0; transform: translateY(10px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .am-concierge-head {
        padding: 0.85rem 1rem;
        background: rgba(255, 255, 255, 0.03);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
      }
      .am-concierge-id {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        min-width: 0;
      }
      .am-concierge-avatar {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        background: linear-gradient(135deg, #dc2626, #991b1b);
        border: 1px solid rgba(254, 202, 202, 0.45);
        color: #ffffff;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.74rem;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .am-concierge-name {
        font-size: 0.86rem;
        font-weight: 800;
        color: #f8fafc;
        line-height: 1.2;
      }
      .am-concierge-status {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.62rem;
        color: #94a3b8;
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .am-concierge-close {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #cbd5e1;
        font-size: 1rem;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: all 0.16s ease;
      }
      .am-concierge-close:hover {
        background: rgba(220, 38, 38, 0.25);
        border-color: #ef4444;
        color: #ffffff;
      }
      .am-tz-strip {
        padding: 0.48rem 0.95rem;
        background: rgba(255, 255, 255, 0.025);
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.62rem;
        color: #94a3b8;
      }
      .am-ics-mini {
        border: 1px solid rgba(239, 68, 68, 0.45);
        background: rgba(220, 38, 38, 0.18);
        color: #fecaca;
        font-family: inherit;
        font-size: 0.61rem;
        font-weight: 700;
        padding: 0.22rem 0.58rem;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.16s ease;
      }
      .am-ics-mini:hover {
        background: #dc2626;
        color: #ffffff;
      }
      .am-concierge-log {
        padding: 0.9rem;
        max-height: 255px;
        min-height: 145px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .am-c-msg {
        max-width: 90%;
        padding: 0.68rem 0.82rem;
        border-radius: 14px;
        font-size: 0.78rem;
        line-height: 1.5;
        word-break: break-word;
      }
      .am-c-msg.bot {
        align-self: flex-start;
        background: rgba(255, 255, 255, 0.055);
        border: 1px solid rgba(255, 255, 255, 0.09);
        color: #e2e8f0;
        border-bottom-left-radius: 4px;
      }
      .am-c-msg.user {
        align-self: flex-end;
        background: linear-gradient(135deg, #b91c1c, #dc2626);
        color: #ffffff;
        border-bottom-right-radius: 4px;
      }
      .am-c-msg-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin-top: 0.55rem;
      }
      .am-c-action-link {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.3rem 0.65rem;
        border-radius: 999px;
        border: 1px solid rgba(239, 68, 68, 0.45);
        background: rgba(220, 38, 38, 0.16);
        color: #fecaca;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.65rem;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .am-c-action-link:hover {
        background: #dc2626;
        border-color: #ef4444;
        color: #ffffff;
      }
      .am-concierge-chips {
        padding: 0.5rem 0.9rem 0.6rem;
        border-top: 1px solid rgba(255, 255, 255, 0.07);
        display: flex;
        flex-wrap: wrap;
        gap: 0.38rem;
        background: rgba(255, 255, 255, 0.02);
      }
      .am-c-chip {
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: rgba(255, 255, 255, 0.04);
        color: #cbd5e1;
        font-family: inherit;
        font-size: 0.7rem;
        font-weight: 500;
        padding: 0.32rem 0.66rem;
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
        align-items: center;
        gap: 0.45rem;
        padding: 0.65rem 0.8rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #06070c;
      }
      .am-concierge-input {
        flex: 1;
        min-width: 0;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.04);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.78rem;
        padding: 0.5rem 0.72rem;
        border-radius: 10px;
        outline: none;
        transition: border-color 0.16s ease;
      }
      .am-concierge-input:focus {
        border-color: #ef4444;
      }
      .am-concierge-send {
        border: none;
        background: linear-gradient(135deg, #dc2626, #ef4444);
        color: #ffffff;
        font-family: inherit;
        font-size: 0.76rem;
        font-weight: 700;
        padding: 0.52rem 0.88rem;
        border-radius: 10px;
        cursor: pointer;
        flex-shrink: 0;
        transition: filter 0.16s ease;
      }
      .am-concierge-send:hover {
        filter: brightness(1.1);
      }
      /* Interactive Linux Terminal Overlay */
      .am-term-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: rgba(3, 4, 8, 0.78);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: "JetBrains Mono", ui-monospace, monospace;
      }
      .am-term-backdrop.open {
        display: flex;
      }
      .am-term-win {
        width: min(760px, 100%);
        max-height: 86vh;
        background: #07080e;
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-top: 1px solid rgba(239, 68, 68, 0.65);
        border-radius: 18px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 32px 90px rgba(0, 0, 0, 0.88), 0 0 48px rgba(220, 38, 38, 0.16);
      }
      .am-term-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.72rem 1rem;
        background: #0e1019;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .am-term-dots {
        display: flex;
        gap: 6px;
      }
      .am-term-dots span {
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }
      .am-term-title {
        font-size: 0.72rem;
        color: #94a3b8;
      }
      .am-term-body {
        flex: 1;
        padding: 1rem 1.15rem;
        overflow-y: auto;
        min-height: 300px;
        max-height: 52vh;
        font-size: 0.78rem;
        line-height: 1.62;
        color: #e2e8f0;
      }
      .am-term-line {
        margin-bottom: 0.45rem;
        white-space: pre-wrap;
        word-break: break-word;
      }
      .am-term-prompt {
        color: #ef4444;
        font-weight: 700;
      }
      .am-term-out-accent {
        color: #6ee7b7;
      }
      .am-term-out-gold {
        color: #fde68a;
      }
      .am-term-out-muted {
        color: #94a3b8;
      }
      .am-term-quick {
        display: flex;
        flex-wrap: wrap;
        gap: 0.38rem;
        padding: 0.55rem 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.07);
        background: rgba(255, 255, 255, 0.02);
      }
      .am-term-chip {
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: rgba(255, 255, 255, 0.04);
        color: #fca5a5;
        font-family: inherit;
        font-size: 0.68rem;
        padding: 0.25rem 0.6rem;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .am-term-chip:hover {
        border-color: #ef4444;
        background: rgba(220, 38, 38, 0.2);
        color: #ffffff;
      }
      .am-term-form {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #05060a;
      }
      .am-term-input {
        flex: 1;
        min-width: 0;
        border: none;
        background: transparent;
        color: #ffffff;
        font-family: inherit;
        font-size: 0.8rem;
        outline: none;
      }
      /* Raycast-Style Global Command Palette (Ctrl+K / Cmd+K) */
      .am-cmd-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10010;
        background: rgba(3, 4, 8, 0.78);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: flex-start;
        justify-content: center;
        padding: 10vh 16px 16px;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      }
      .am-cmd-backdrop.open { display: flex; }
      .am-cmd-box {
        width: min(580px, 100%);
        background: rgba(11, 12, 18, 0.97);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-top: 1px solid rgba(239, 68, 68, 0.65);
        border-radius: 18px;
        overflow: hidden;
        box-shadow: 0 32px 95px rgba(0, 0, 0, 0.9), 0 0 42px rgba(220, 38, 38, 0.16);
      }
      .am-cmd-head {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .am-cmd-input {
        flex: 1;
        background: transparent;
        border: none;
        outline: none;
        color: #ffffff;
        font-size: 0.92rem;
        font-family: inherit;
      }
      .am-cmd-list {
        max-height: 360px;
        overflow-y: auto;
        padding: 8px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .am-cmd-item {
        width: 100%;
        text-align: left;
        padding: 10px 12px;
        border-radius: 11px;
        border: 1px solid transparent;
        background: transparent;
        color: #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        cursor: pointer;
        transition: all 0.12s ease;
      }
      .am-cmd-item.selected,
      .am-cmd-item:hover {
        background: rgba(220, 38, 38, 0.18);
        border-color: rgba(239, 68, 68, 0.45);
        color: #ffffff;
      }
      .am-cmd-tag {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.64rem;
        color: #94a3b8;
        padding: 2px 7px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.06);
        flex-shrink: 0;
      }
      .am-cmd-foot {
        padding: 8px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.07);
        display: flex;
        justify-content: space-between;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 0.64rem;
        color: #71717a;
        background: #06070c;
      }
      @media (max-width: 520px) {
        .am-concierge-root {
          right: 12px;
          bottom: 12px;
        }
        .am-tz-strip {
          flex-direction: column;
          align-items: flex-start;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Mount the floating Client Concierge & Interactive Linux Terminal into the DOM.
   */
  function mountConcierge() {
    try {
      if (!document.body) {
        setTimeout(mountConcierge, 50);
        return;
      }
      if (document.getElementById("amConciergeRoot")) return;

      injectStyles();
      initPWA();
      const ctx = getPageContext();
      const initStatus = getKolkataStatus();

      const root = document.createElement("div");
      root.className = "am-concierge-root";
      root.id = "amConciergeRoot";

      root.innerHTML = `
        <div class="am-concierge-panel" id="amConciergePanel" role="dialog" aria-label="Client Concierge Quick-Ask">
          <div class="am-concierge-head">
            <div class="am-concierge-id">
              <div class="am-concierge-avatar">AM</div>
              <div style="min-width:0;">
                <div class="am-concierge-name">Client Concierge</div>
                <div class="am-concierge-status" id="amConciergeStatus">${initStatus.badgeText}</div>
              </div>
            </div>
            <button type="button" class="am-concierge-close" id="amConciergeClose" aria-label="Close concierge">×</button>
          </div>
          <div class="am-tz-strip">
            <span id="amTzCompare">${initStatus.subText}</span>
            <button type="button" class="am-ics-mini" id="amQuickIcsBtn" title="Download Discovery Call .ics invite">Book Call (.ics)</button>
          </div>
          <div class="am-concierge-log" id="amConciergeLog"></div>
          <div class="am-concierge-chips" id="amConciergeChips"></div>
          <form class="am-concierge-form" id="amConciergeForm">
            <input type="text" class="am-concierge-input" id="amConciergeInput" placeholder="Ask about pricing, bots, call, IST..." autocomplete="off" />
            <button type="submit" class="am-concierge-send">Ask</button>
          </form>
        </div>
        <div class="am-fab-stack">
          <button type="button" class="am-cli-fab" id="amCmdFab" title="Command Palette (Ctrl + K)">
            <span style="color:#f59e0b;">⌘K</span>
          </button>
          <button type="button" class="am-cli-fab" id="amCliFab" title="Open Interactive Linux Terminal (Alt + T)">
            <span style="color:#ef4444;">&gt;_</span> CLI
          </button>
          <button type="button" class="am-concierge-fab" id="amConciergeFab" aria-expanded="false" aria-controls="amConciergePanel">
            <span class="am-concierge-pulse ${initStatus.isOnline ? "" : "offhours"}" id="amFabPulse" aria-hidden="true"></span>
            <span>Quick Ask</span>
          </button>
        </div>
      `;

      document.body.appendChild(root);

      // Mount Interactive Linux Terminal Modal
      const termBackdrop = document.createElement("div");
      termBackdrop.className = "am-term-backdrop";
      termBackdrop.id = "amTermBackdrop";
      termBackdrop.setAttribute("role", "dialog");
      termBackdrop.setAttribute("aria-label", "Avinaba Interactive Linux Terminal");
      termBackdrop.innerHTML = `
        <div class="am-term-win">
          <div class="am-term-bar">
            <div class="am-term-dots">
              <span style="background:#ef4444;"></span>
              <span style="background:#f59e0b;"></span>
              <span style="background:#10b981;"></span>
            </div>
            <span class="am-term-title">avinaba@devil-monarch:~ (zsh • Alt+T)</span>
            <button type="button" class="am-concierge-close" id="amTermClose" aria-label="Close terminal">×</button>
          </div>
          <div class="am-term-body" id="amTermBody"></div>
          <div class="am-term-quick" id="amTermQuick">
            <button type="button" class="am-term-chip" data-tcmd="neofetch">neofetch</button>
            <button type="button" class="am-term-chip" data-tcmd="whoami">whoami</button>
            <button type="button" class="am-term-chip" data-tcmd="ls projects">ls projects</button>
            <button type="button" class="am-term-chip" data-tcmd="cat skills.json">cat skills.json</button>
            <button type="button" class="am-term-chip" data-tcmd="open ai-lab">open ai-lab</button>
            <button type="button" class="am-term-chip" data-tcmd="open systems-lab">open systems-lab</button>
            <button type="button" class="am-term-chip" data-tcmd="play rush">play rush</button>
            <button type="button" class="am-term-chip" data-tcmd="sudo hire">sudo hire</button>
          </div>
          <form class="am-term-form" id="amTermForm">
            <span class="am-term-prompt">avinaba@arch:~$</span>
            <input type="text" class="am-term-input" id="amTermInput" placeholder="Type 'help', 'neofetch', 'cat skills.json', 'sudo hire'..." autocomplete="off" spellcheck="false" />
          </form>
        </div>
      `;
      document.body.appendChild(termBackdrop);

      // Mount Raycast-Style Global Command Palette (Ctrl + K / Cmd + K)
      const cmdBackdrop = document.createElement("div");
      cmdBackdrop.className = "am-cmd-backdrop";
      cmdBackdrop.id = "amCmdBackdrop";
      cmdBackdrop.setAttribute("role", "dialog");
      cmdBackdrop.setAttribute("aria-label", "Global Command Palette");
      cmdBackdrop.innerHTML = `
        <div class="am-cmd-box">
          <div class="am-cmd-head">
            <span style="color:#ef4444;font-family:'JetBrains Mono',monospace;font-weight:700;">⌘K</span>
            <input type="text" class="am-cmd-input" id="amCmdInput" placeholder="Search 15 games, AI Lab, OS Lab, Monarch OS, GitHub repos, or actions..." autocomplete="off" />
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#71717a;">ESC</span>
          </div>
          <div class="am-cmd-list" id="amCmdList"></div>
          <div class="am-cmd-foot">
            <span>↑↓ Navigate • Enter to Run</span>
            <span>MONARCH COMMAND PALETTE</span>
          </div>
        </div>
      `;
      document.body.appendChild(cmdBackdrop);

      const panel = document.getElementById("amConciergePanel");
      const fab = document.getElementById("amConciergeFab");
      const cliFab = document.getElementById("amCliFab");
      const cmdFab = document.getElementById("amCmdFab");
      const closeBtn = document.getElementById("amConciergeClose");
      const log = document.getElementById("amConciergeLog");
      const chipsWrap = document.getElementById("amConciergeChips");
      const form = document.getElementById("amConciergeForm");
      const input = document.getElementById("amConciergeInput");
      const statusEl = document.getElementById("amConciergeStatus");
      const tzCompareEl = document.getElementById("amTzCompare");
      const fabPulse = document.getElementById("amFabPulse");
      const quickIcsBtn = document.getElementById("amQuickIcsBtn");

      function setOpen(open) {
        if (!panel || !fab) return;
        panel.classList.toggle("open", open);
        fab.setAttribute("aria-expanded", String(open));
        if (open) {
          refreshClock();
          setTimeout(() => { if (input) input.focus(); }, 40);
        }
      }

      // Refresh Live Kolkata (IST) clock every 30s
      function refreshClock() {
        const st = getKolkataStatus();
        if (statusEl) statusEl.textContent = st.badgeText;
        if (tzCompareEl) tzCompareEl.textContent = st.subText;
        if (fabPulse) fabPulse.classList.toggle("offhours", !st.isOnline);
      }
      setInterval(refreshClock, 30000);

      if (quickIcsBtn) {
        quickIcsBtn.addEventListener("click", () => {
          const ok = downloadDiscoveryCallICS();
          quickIcsBtn.textContent = ok ? "Invite Saved ✓" : "Email Me";
          setTimeout(() => { quickIcsBtn.textContent = "Book Call (.ics)"; }, 2200);
        });
      }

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
            } else if (act.downloadIcs) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "am-c-action-link";
              btn.textContent = act.label;
              btn.addEventListener("click", () => {
                downloadDiscoveryCallICS();
                btn.textContent = ".ics Downloaded ✓";
              });
              row.appendChild(btn);
            } else if (act.href) {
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

      function handleConciergeQuery(rawText) {
        const clean = (rawText || "").trim();
        if (!clean) return;
        addMsg("user", clean);
        const reply = getConciergeReply(clean);
        setTimeout(() => {
          addMsg("bot", reply.text, reply.actions);
        }, 120);
      }

      // Render page-aware quick-ask chips
      ctx.chips.forEach((chip) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "am-c-chip";
        btn.textContent = chip.label;
        btn.addEventListener("click", () => handleConciergeQuery(chip.q));
        chipsWrap.appendChild(btn);
      });

      fab.addEventListener("click", () => setOpen(!panel.classList.contains("open")));
      closeBtn.addEventListener("click", () => setOpen(false));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = "";
        handleConciergeQuery(val);
      });

      /* ---------------------------------------------------------------------
         INTERACTIVE LINUX TERMINAL CONTROLLER
         --------------------------------------------------------------------- */
      const termBody = document.getElementById("amTermBody");
      const termForm = document.getElementById("amTermForm");
      const termInput = document.getElementById("amTermInput");
      const termClose = document.getElementById("amTermClose");
      const cmdHistory = [];
      let histIdx = -1;

      function termPrint(text, cls) {
        const div = document.createElement("div");
        div.className = "am-term-line " + (cls || "");
        div.textContent = text;
        termBody.appendChild(div);
        termBody.scrollTop = termBody.scrollHeight;
      }

      function setTermOpen(open) {
        if (!termBackdrop || !termBody) return;
        termBackdrop.classList.toggle("open", open);
        if (open) {
          setOpen(false);
          if (!termBody.childElementCount) {
            termPrint("DEVIL-MONARCH OS v2.6 // Interactive Systems & AI/ML Shell", "am-term-out-gold");
            termPrint("Type 'help' or click any command chip below to inspect Avinaba's stack.", "am-term-out-muted");
          }
          setTimeout(() => { if (termInput) termInput.focus(); }, 40);
        }
      }

      function runCliCommand(raw) {
        const cmd = (raw || "").trim();
        if (!cmd) return;
        cmdHistory.unshift(cmd);
        histIdx = -1;

        const echo = document.createElement("div");
        echo.className = "am-term-line";
        echo.innerHTML = `<span class="am-term-prompt">avinaba@arch:~$</span> `;
        const span = document.createElement("span");
        span.textContent = cmd;
        echo.appendChild(span);
        termBody.appendChild(echo);

        const lower = cmd.toLowerCase();
        if (lower === "help") {
          termPrint([
            "Available commands:",
            "  whoami           -> Developer profile & live Kolkata (IST) status",
            "  neofetch         -> System specs, degree & core tech stack",
            "  ls projects      -> List interactive pages, bots & systems projects",
            "  cat skills.json  -> Dump structured JSON of technical skills",
            "  play drift|spindle|rush -> Launch any Crimson Arcade browser game",
            "  open ai-lab|systems-lab|studio|bots|scraping|uiux -> Navigate to page",
            "  book             -> Download 1-click Discovery Call (.ics)",
            "  sudo hire        -> Recruiter & freelance fast-track",
            "  clear / exit     -> Clear terminal or close shell"
          ].join("\n"), "am-term-out-muted");
        } else if (lower === "whoami") {
          const st = getKolkataStatus();
          termPrint(
            `Avinaba Maity — B.Tech CSE (AI & ML), Techno India University (7.87 CGPA)\nLocation: Kolkata, India • ${st.badgeText}\nFocus: Python Automation, discord.py, Playwright, Figma UI/UX, Linux & Low-Level Systems`,
            "am-term-out-accent"
          );
        } else if (lower === "neofetch") {
          termPrint([
            "    /\\      avinaba@devil-monarch",
            "   /  \\     -------------------------",
            "  / /\\ \\    OS: Linux / Arch + Kernel Study",
            " / ____ \\   Degree: B.Tech CSE (AI & ML)",
            "/_/    \\_\\  Langs: Python, C, C++, Java, SQL, Asm",
            "            Cloud: Render SG, UptimeRobot, GitHub Pages",
            "            Design: Figma Systems, HTML5 Canvas, Three.js",
            "            Arcade: Crimson Drift, Spindle, Rush"
          ].join("\n"), "am-term-out-gold");
        } else if (lower === "ls" || lower === "ls projects") {
          termPrint([
            "drwxr-xr-x  ai-lab.html        # Neural Net, A* Pathfinding & K-Means Canvas Lab",
            "drwxr-xr-x  systems-lab.html   # CPU Scheduler (Gantt) & Virtual Memory Paging Lab",
            "drwxr-xr-x  studio.html        # Quote Estimator (USD/INR) & Live Bot Simulator",
            "drwxr-xr-x  discord-bots.html  # discord.py 2.4 + Render SG Architecture",
            "drwxr-xr-x  web-scraping.html  # Live DOM-to-CSV/JSON Playwright Sandbox",
            "drwxr-xr-x  ui-ux.html         # Before/After Slider & Figma Token Playground",
            "drwxr-xr-x  games.html         # 3 Playable HTML5/Three.js Browser Games",
            "-rw-r--r--  kernel-os-study/   # C/C++ Hypervisors, Reverse Eng. & Arduino"
          ].join("\n"), "am-term-out-accent");
        } else if (lower === "cat skills.json") {
          termPrint(JSON.stringify({
            languages: ["Python", "C", "C++", "Java", "SQL", "x86 Assembly (Basics)"],
            automation_cloud: ["discord.py", "Playwright", "BeautifulSoup", "Pandas", "Render", "UptimeRobot"],
            ai_ml_cs: ["Neural Networks", "A* Search", "K-Means", "Operating Systems", "Linux", "DBMS"],
            design_web: ["Figma", "Design Systems", "HTML5 Canvas", "Three.js", "Web Audio"]
          }, null, 2), "am-term-out-muted");
        } else if (lower.startsWith("play ")) {
          const g = lower.split(/\s+/)[1];
          const map = { drift: "crimson_drift.html", spindle: "crimson_spindle.html", rush: "crimson_rush.html" };
          if (map[g]) {
            termPrint(`Launching ${map[g]}...`, "am-term-out-gold");
            setTimeout(() => { window.location.href = map[g]; }, 350);
          } else {
            termPrint("Unknown arena. Try: play drift | play spindle | play rush", "am-term-out-muted");
          }
        } else if (lower.startsWith("open ")) {
          const p = lower.split(/\s+/)[1];
          const map = {
            "ai-lab": "ai-lab.html", lab: "ai-lab.html",
            "systems-lab": "systems-lab.html", systems: "systems-lab.html", os: "systems-lab.html",
            studio: "studio.html",
            bots: "discord-bots.html", scraping: "web-scraping.html",
            uiux: "ui-ux.html", games: "games.html", home: "index.html"
          };
          if (map[p]) {
            termPrint(`Navigating to ${map[p]}...`, "am-term-out-gold");
            setTimeout(() => { window.location.href = map[p]; }, 300);
          } else {
            termPrint("Pages: ai-lab | systems-lab | studio | bots | scraping | uiux | games | home", "am-term-out-muted");
          }
        } else if (lower === "book") {
          downloadDiscoveryCallICS();
          termPrint("✓ Downloaded avinaba-maity-discovery-call.ics (6:00 PM IST slot).", "am-term-out-accent");
        } else if (lower === "sudo hire" || lower === "hire") {
          copyTextSafe(EMAIL);
          termPrint([
            "[sudo] access granted for recruiter/client.",
            `✓ Email copied to clipboard: ${EMAIL}`,
            `✓ Fiverr Escrow : ${FIVERR_URL}`,
            `✓ LinkedIn      : ${LINKEDIN_URL}`,
            `✓ GitHub        : ${GITHUB_URL}`,
            "Tip: run 'book' for a .ics Discovery Call or 'open studio' for an instant quote."
          ].join("\n"), "am-term-out-accent");
        } else if (lower === "clear") {
          termBody.innerHTML = "";
        } else if (lower === "exit" || lower === "quit") {
          setTermOpen(false);
        } else {
          termPrint(`zsh: command not found: ${cmd}. Type 'help' to see available commands.`, "am-term-out-muted");
        }
      }

      if (cliFab) cliFab.addEventListener("click", () => setTermOpen(true));
      if (termClose) termClose.addEventListener("click", () => setTermOpen(false));
      termBackdrop.addEventListener("click", (e) => {
        if (e.target === termBackdrop) setTermOpen(false);
      });

      /* ---------------------------------------------------------------------
         GLOBAL RAYCAST COMMAND PALETTE CONTROLLER (Ctrl+K / Cmd+K)
         --------------------------------------------------------------------- */
      const cmdInput = document.getElementById("amCmdInput");
      const cmdList = document.getElementById("amCmdList");
      let cmdSelIdx = 0;
      let cmdFiltered = [];

      const ALL_GAMES_LIST = [
        ["Crimson Drift", "crimson_drift.html", "Boss Rush"],
        ["Crimson Spindle", "crimson_spindle.html", "2D Platformer"],
        ["Crimson Rush", "crimson_rush.html", "3D Runner"],
        ["Crimson Pulse", "crimson_pulse.html", "Rhythm"],
        ["Crimson Citadel", "crimson_citadel.html", "Tower Defense"],
        ["Crimson Breaker", "crimson_breaker.html", "Brick-Breaker"],
        ["Crimson Deck", "crimson_deck.html", "Card Battler"],
        ["Crimson Orbit", "crimson_orbit.html", "Bullet-Hell"],
        ["Crimson Vanguard", "crimson_vanguard.html", "Twin-Stick Shooter"],
        ["Crimson Apex", "crimson_apex.html", "Drift Racer"],
        ["Crimson Phantom", "crimson_phantom.html", "Stealth Heist"],
        ["Crimson Tetra", "crimson_tetra.html", "Puzzle"],
        ["Crimson Serpent", "crimson_serpent.html", "Arena Snake"],
        ["Crimson Echo", "crimson_echo.html", "Time-Loop Co-Op"],
        ["Crimson Ricochet", "crimson_ricochet.html", "Mirror Assassin"]
      ];

      const CMD_ITEMS = [
        { label: "🖥️ Boot MONARCH OS (Web Desktop + GitHub Pulse)", tag: "OS", keys: "desktop os hyprland github pulse", run: () => { window.location.href = "os.html"; } },
        { label: "🧠 Open AI & ML Mini-Lab v2 (Transformer + Digit Net)", tag: "LAB", keys: "ai ml neural transformer digit astar kmeans", run: () => { window.location.href = "ai-lab.html"; } },
        { label: "⚙️ Open OS & Systems Lab (CPU, MMU, x86, VM-Exit, CrackMe)", tag: "LAB", keys: "systems os cpu memory assembly kernel crackme", run: () => { window.location.href = "systems-lab.html"; } },
        { label: "🎮 Open Crimson Arcade Hub (15 Playable Games)", tag: "ARCADE", keys: "games arcade hub scores", run: () => { window.location.href = "games.html"; } },
        { label: "🎲 Launch Random Crimson Arcade Game", tag: "PLAY", keys: "random surprise game play", run: () => { const pick = ALL_GAMES_LIST[Math.floor(Math.random() * ALL_GAMES_LIST.length)]; window.location.href = pick[1]; } },
        { label: "💼 Open Client Studio (Quote Estimator & Bot Simulator)", tag: "STUDIO", keys: "studio quote estimator discord bot", run: () => { window.location.href = "studio.html"; } },
        { label: "📄 Download Avinaba Maity ATS Resume (PDF)", tag: "CV", keys: "cv resume pdf hire", run: () => { const a = document.createElement("a"); a.href = CV_URL; a.download = ""; a.click(); } },
        { label: "📅 Book Discovery Call (.ics Calendar Invite)", tag: "ACTION", keys: "book call meeting ics schedule", run: () => { downloadDiscoveryCallICS(); } },
        { label: "📋 Copy Email (avinaba.maity0@gmail.com)", tag: "ACTION", keys: "copy email contact", run: () => { copyTextSafe(EMAIL); } },
        { label: "💻 Open Interactive Linux Terminal (Alt+T)", tag: "CLI", keys: "terminal cli shell neofetch", run: () => { setCmdOpen(false); setTermOpen(true); } },
        { label: "🔧 GitHub Repo: tiny-x86-bootloader (NASM / QEMU)", tag: "GITHUB", keys: "github repo bootloader asm nasm", run: () => { window.open("https://github.com/devil-monarch/tiny-x86-bootloader", "_blank", "noopener"); } },
        { label: "🔧 GitHub Repo: my-malloc-c (Custom C Heap Allocator)", tag: "GITHUB", keys: "github repo malloc c heap", run: () => { window.open("https://github.com/devil-monarch/my-malloc-c", "_blank", "noopener"); } },
        { label: "🏠 Portfolio Home", tag: "PAGE", keys: "home index portfolio", run: () => { window.location.href = "index.html"; } },
        ...ALL_GAMES_LIST.map(([name, href, genre]) => ({
          label: `🎮 Play ${name}`,
          tag: genre.toUpperCase(),
          keys: `play game ${name.toLowerCase()} ${genre.toLowerCase()}`,
          run: () => { window.location.href = href; }
        }))
      ];

      function renderCmdItems(query) {
        const q = (query || "").trim().toLowerCase();
        const extra = deferredInstallPrompt
          ? [{ label: "📲 Install Portfolio & Arcade as App (PWA)", tag: "PWA", keys: "install pwa app offline", run: () => { deferredInstallPrompt.prompt(); deferredInstallPrompt = null; } }]
          : [];
        const all = [...extra, ...CMD_ITEMS];
        cmdFiltered = q
          ? all.filter((it) => it.label.toLowerCase().includes(q) || it.keys.includes(q) || it.tag.toLowerCase().includes(q))
          : all.slice(0, 14);
        cmdSelIdx = Math.min(cmdSelIdx, Math.max(0, cmdFiltered.length - 1));

        cmdList.innerHTML = "";
        if (!cmdFiltered.length) {
          cmdList.innerHTML = `<div style="padding:18px;text-align:center;color:#71717a;font-family:'JetBrains Mono',monospace;font-size:0.76rem;">No matching commands or games.</div>`;
          return;
        }
        cmdFiltered.forEach((it, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "am-cmd-item" + (idx === cmdSelIdx ? " selected" : "");
          btn.innerHTML = `<span style="font-size:0.82rem;font-weight:600;">${it.label}</span><span class="am-cmd-tag">${it.tag}</span>`;
          btn.addEventListener("click", () => { setCmdOpen(false); it.run(); });
          cmdList.appendChild(btn);
        });
      }

      function setCmdOpen(open) {
        cmdBackdrop.classList.toggle("open", open);
        if (open) {
          setOpen(false);
          setTermOpen(false);
          cmdInput.value = "";
          cmdSelIdx = 0;
          renderCmdItems("");
          setTimeout(() => cmdInput.focus(), 30);
        }
      }

      if (cmdFab) cmdFab.addEventListener("click", () => setCmdOpen(true));
      cmdBackdrop.addEventListener("click", (e) => { if (e.target === cmdBackdrop) setCmdOpen(false); });
      cmdInput.addEventListener("input", () => { cmdSelIdx = 0; renderCmdItems(cmdInput.value); });
      cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdSelIdx = (cmdSelIdx + 1) % Math.max(1, cmdFiltered.length);
          renderCmdItems(cmdInput.value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdSelIdx = (cmdSelIdx - 1 + Math.max(1, cmdFiltered.length)) % Math.max(1, cmdFiltered.length);
          renderCmdItems(cmdInput.value);
        } else if (e.key === "Enter" && cmdFiltered[cmdSelIdx]) {
          e.preventDefault();
          const chosen = cmdFiltered[cmdSelIdx];
          setCmdOpen(false);
          chosen.run();
        }
      });

      termBackdrop.querySelectorAll("[data-tcmd]").forEach((btn) => {
        btn.addEventListener("click", () => runCliCommand(btn.getAttribute("data-tcmd")));
      });
      termForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = termInput.value;
        termInput.value = "";
        runCliCommand(val);
      });
      termInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" && cmdHistory.length) {
          e.preventDefault();
          histIdx = Math.min(cmdHistory.length - 1, histIdx + 1);
          termInput.value = cmdHistory[histIdx];
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          histIdx = Math.max(-1, histIdx - 1);
          termInput.value = histIdx === -1 ? "" : cmdHistory[histIdx];
        }
      });

      window.addEventListener("keydown", (e) => {
        const key = (e.key || "").toLowerCase();
        if ((e.ctrlKey || e.metaKey) && key === "k") {
          e.preventDefault();
          setCmdOpen(!cmdBackdrop.classList.contains("open"));
        } else if (e.altKey && key === "t") {
          e.preventDefault();
          setTermOpen(!termBackdrop.classList.contains("open"));
        } else if (key === "escape") {
          if (cmdBackdrop.classList.contains("open")) setCmdOpen(false);
          else if (termBackdrop.classList.contains("open")) setTermOpen(false);
          else if (panel.classList.contains("open")) setOpen(false);
        }
      });
      document.addEventListener("click", (e) => {
        if (panel.classList.contains("open") && e.target instanceof Node && !root.contains(e.target)) {
          setOpen(false);
        }
      });

      // Seed initial page-aware greeting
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
