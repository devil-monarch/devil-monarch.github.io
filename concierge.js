/**
 * =============================================================================
 * AVINABA MAITY // GLOBAL CLIENT CONCIERGE + VOICE + JD MATCHER + CLI + CMD-K
 * =============================================================================
 * Self-injecting global suite (Unified with devil-monarch.github.io/works/):
 *  1. Live Kolkata (IST) Availability vs. Visitor Local Time
 *  2. Smart Page-Aware Client Concierge + 1-click `.ics` Discovery Call Invite
 *  3. Recruiter Job Description Matcher (`🎯 JD Match`)
 *  4. Web Speech API Voice Control (`🎙️`) — incl. /works/ 21-Style jumps
 *  5. Cross-Site Raycast-Style Command Palette (`⌘K` / `Ctrl + K`)
 *  6. Interactive Linux Terminal (`>_ CLI` / `Alt + T`) + PWA Auto-Register
 *  7. Smoked-Obsidian Crimson Headlines, Multi-Dropdown Fix & Interactive Motion
 */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;

  const EMAIL = "avinaba.maity0@gmail.com";
  const FIVERR_URL = "https://www.fiverr.com/devilmonarch";
  const GITHUB_URL = "https://github.com/devil-monarch";
  const LINKEDIN_URL = "https://www.linkedin.com/in/avinaba-maity-251b7735a";
  const WORKS_URL = "https://devil-monarch.github.io/works/";
  const CV_URL = "avinaba_maity_cv.pdf";

  const WORKS_STYLES = [
    ["01", "Action Spiral",          "action-spiral",         "3D Translucent Spine & Helical Cards"],
    ["02", "Liquid Cursor Reveal",   "liquid-reveal",         "GPU Metaballs over Portrait"],
    ["03", "3D Page Flythrough",     "page-flythrough",       "Tilted Cobalt-to-Purple 3D Runway"],
    ["04", "Object Click Momentum",  "object-momentum",       "3D Physics Collision Cluster"],
    ["05", "Particle Disintegration","particle-disintegrate", "28k Depth-Lit 3D Face Particles"],
    ["06", "Genie Scroll",           "genie-scroll",          "Editorial Posters with Genie Pinch"],
    ["07", "3D Product Flip",        "product-flip",          "Sculpted 3D Can & Back System Specs"],
    ["08", "Hyperspace Tunnel",      "hyperspace-tunnel",     "80-Tile Curved Mosaic Warp Tunnel"],
    ["09", "Clip-Path Reveal",       "clip-path-reveal",      "Liquid Dark-Chrome Expanding Portal"],
    ["10", "Cylinder Carousel",      "cylinder-carousel",     "Curved 3D WebGL Poster Drum"],
    ["11", "Agentic Build",          "agentic-build",         "4 AI Agents Drawing Blueprint Live"],
    ["12", "Dot Matrix Reveal",      "dot-matrix-reveal",     "WebGLRenderTarget Halftone Matrix"],
    ["13", "Liquid Distortion",      "liquid-distortion",     "Viscous UV-Advection Fluid Stretch"],
    ["14", "Particle Morph",         "particle-morph",        "Brutalist Gallery Morphing Sculptures"],
    ["15", "Record Wall",            "record-wall",           "Oak Vinyl Shelf, Disc & Tonearm"],
    ["16", "Rift Transition",        "rift-transition",       "Pixel-Dithered Amber Rift Shader"],
    ["17", "Floral Scramble",        "floral-scramble",       "Dual-Depth Botanical Meadow Physics"],
    ["18", "Grid Collage",           "grid-collage",          "Perforated Stamp & 3D Flip Tiles"],
    ["19", "Book Flip",              "book-flip",             "Hardcover Library & Hinged Spread"],
    ["20", "Warped Grid",            "warped-grid",           "3D Gravity-Well Wireframe Index"],
    ["21", "Walkthrough Zoom",       "walkthrough-zoom",      "5-Room Twilight Glass Pavilion"]
  ];

  let deferredInstallPrompt = null;

  function openWorksStyle(styleId) {
    const target = styleId ? `${WORKS_URL}#style=${styleId}` : WORKS_URL;
    window.open(target, "_blank", "noopener,noreferrer");
  }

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

  function getKolkataStatus() {
    try {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
      }).format(now);
      const istHourStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false
      }).format(now);
      const parsedHour = parseInt(istHourStr.replace(/\D/g, ""), 10);
      const istHour24 = Number.isNaN(parsedHour) ? 12 : parsedHour % 24;
      const localTime = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit", minute: "2-digit", hour12: true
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

  function downloadDiscoveryCallICS() {
    try {
      if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) return false;
      const target = new Date(Date.now() + 86400000);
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

  const JD_SKILL_MAP = [
    { keys: ["python", "automation", "script", "backend", "api", "fastapi", "flask"], label: "Python Automation & WASM IDE", proof: "ide.html" },
    { keys: ["machine learning", "ml", "ai", "neural", "deep learning", "transformer", "pytorch", "tensorflow", "data"], label: "AI & ML Mini-Lab v2 (MLP, Transformer, Digit Net)", proof: "ai-lab.html" },
    { keys: ["c++", "c ", "assembly", "nasm", "kernel", "os", "operating system", "linux", "memory", "malloc", "embedded", "low-level", "kvm", "hypervisor", "vt-x", "ept", "vmm", "virtualization", "ebpf", "seccomp", "syscall", "lsm"], label: "7-Module Systems Lab (VT-x/EPT + eBPF) & tiny-kvm-vmm", proof: "systems-lab.html" },
    { keys: ["network", "tcp", "tls", "security", "cyber", "firewall", "http", "socket"], label: "Computer Networks & Security Lab", proof: "net-lab.html" },
    { keys: ["scrape", "scraping", "playwright", "beautifulsoup", "pandas", "etl", "csv", "crawler"], label: "Playwright / Pandas Scraping Sandbox", proof: "web-scraping.html" },
    { keys: ["discord", "bot", "webhook", "sqlite", "cloud", "render"], label: "24/7 Discord Bots & Live Simulator", proof: "studio.html#bot-demo" },
    { keys: ["frontend", "javascript", "html", "css", "tailwind", "canvas", "three.js", "webgl", "shader", "glsl", "pwa", "ui", "ux", "figma", "creative", "design"], label: "21-Style WebGL & UI/UX Works Showcase + 3D Sanctuary", proof: WORKS_URL, external: true }
  ];

  function analyzeJobDescription(jdText) {
    const lower = " " + (jdText || "").toLowerCase() + " ";
    const matches = [];
    JD_SKILL_MAP.forEach((item) => {
      const hits = item.keys.filter((k) => lower.includes(k));
      if (hits.length) matches.push({ ...item, hits });
    });
    const score = matches.length
      ? Math.min(98, 54 + matches.length * 10 + matches.reduce((s, m) => s + Math.min(3, m.hits.length), 0) * 2)
      : 64;
    const topLabels = matches.length
      ? matches.slice(0, 3).map((m) => m.label).join(", ")
      : "Python Automation, AI & ML Lab v2, 7-Module Systems Lab (KVM/eBPF), and 21-Style WebGL Showcase";
    const pitch = `Hi! Based on your role, Avinaba Maity (B.Tech CSE AI & ML, 7.87 CGPA) is a ${score}% match — backed by live interactive demos including ${topLabels}. Explore everything at https://devil-monarch.github.io & ${WORKS_URL} or email ${EMAIL}.`;
    return { score, matches, pitch };
  }

  function executeVoiceTranscript(text) {
    const t = (text || "").toLowerCase();
    // Voice jumps directly into the 21-Style /works/ Showcase
    if (t.includes("dot matrix") || t.includes("halftone")) { openWorksStyle("dot-matrix-reveal"); return "Opening 21-Style Works → Dot Matrix Reveal..."; }
    if (t.includes("book") || t.includes("library")) { openWorksStyle("book-flip"); return "Opening 21-Style Works → Book Flip..."; }
    if (t.includes("hyperspace") || t.includes("tunnel")) { openWorksStyle("hyperspace-tunnel"); return "Opening 21-Style Works → Hyperspace Tunnel..."; }
    if (t.includes("record") || t.includes("vinyl")) { openWorksStyle("record-wall"); return "Opening 21-Style Works → Record Wall..."; }
    if (t.includes("warped") || t.includes("gravity")) { openWorksStyle("warped-grid"); return "Opening 21-Style Works → Warped Grid..."; }
    if (t.includes("floral") || t.includes("flower")) { openWorksStyle("floral-scramble"); return "Opening 21-Style Works → Floral Scramble..."; }
    if (t.includes("rift")) { openWorksStyle("rift-transition"); return "Opening 21-Style Works → Rift Transition..."; }
    if (t.includes("walkthrough") || t.includes("pavilion")) { openWorksStyle("walkthrough-zoom"); return "Opening 21-Style Works → Walkthrough Zoom..."; }
    if (t.includes("face") || t.includes("particle")) { openWorksStyle("particle-disintegrate"); return "Opening 21-Style Works → 3D Face Particles..."; }
    if (t.includes("works") || t.includes("21") || t.includes("showcase") || t.includes("styles")) { openWorksStyle(""); return "Opening 21-Style Works Showcase..."; }

    // OG Site voice navigation
    if (t.includes("monarch") || t.includes("desktop") || t.includes("os")) { window.location.href = "os.html"; return "Booting MONARCH OS..."; }
    if (t.includes("world") || t.includes("3d") || t.includes("sanctuary")) { window.location.href = "world.html"; return "Entering 3D Cyber-Sanctuary..."; }
    if (t.includes("python") || t.includes("ide") || t.includes("code")) { window.location.href = "ide.html"; return "Launching MONARCH Python IDE..."; }
    if (t.includes("network") || t.includes("security") || t.includes("tcp")) { window.location.href = "net-lab.html"; return "Opening Networks & Security Lab..."; }
    if (t.includes("shader") || t.includes("gpu") || t.includes("glsl")) { window.location.href = "shader-lab.html"; return "Launching GPU Shader Studio..."; }
    if (t.includes("system") || t.includes("assembly") || t.includes("kernel") || t.includes("kvm") || t.includes("hypervisor") || t.includes("ept") || t.includes("ebpf") || t.includes("seccomp") || t.includes("syscall")) { window.location.href = "systems-lab.html"; return "Opening 7-Module OS & Systems Lab..."; }
    if (t.includes("ai") || t.includes("machine") || t.includes("neural")) { window.location.href = "ai-lab.html"; return "Opening AI & ML Lab v2..."; }
    if (t.includes("studio") || t.includes("quote") || t.includes("bot")) { window.location.href = "studio.html"; return "Opening Client Studio..."; }
    if (t.includes("drift")) { window.location.href = "crimson_drift.html"; return "Launching Crimson Drift..."; }
    if (t.includes("rush")) { window.location.href = "crimson_rush.html"; return "Launching Crimson Rush..."; }
    if (t.includes("ricochet")) { window.location.href = "crimson_ricochet.html"; return "Launching Crimson Ricochet..."; }
    if (t.includes("game") || t.includes("arcade")) { window.location.href = "games.html"; return "Opening 15-Game Crimson Arcade..."; }
    if (t.includes("home")) { window.location.href = "index.html"; return "Returning Home..."; }
    return `Heard "${text}" — try "Open Works", "Boot Monarch OS", "Open Systems Lab", or "Dot Matrix".`;
  }

  function getPageContext() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("os.html") || path.endsWith("/os")) return {
      greeting: "Booted into MONARCH OS! Try the native Kernel eBPF/Seccomp Guard on the dock, sync Live GitHub Pulse, or jump into the 21-Style Works Showcase.",
      primaryAction: { label: "21-Style Works ↗", href: WORKS_URL, external: true },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "Tell me about the KVM hypervisor and eBPF", label: "KVM & eBPF" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("world")) return {
      greeting: "Exploring the 3D Cyber-Sanctuary? Visit all 9 glowing monoliths (incl. KVM Core), trigger the eBPF Dome Beacon, or check out the 21-Style WebGL Works!",
      primaryAction: { label: "21-Style Works ↗", href: WORKS_URL, external: true },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "Tell me about the KVM hypervisor and eBPF", label: "KVM & eBPF" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("ide")) return {
      greeting: "Running real CPython 3.12 WebAssembly in MONARCH IDE! Need custom Python automation, scraping, or backend bots?",
      primaryAction: { label: "Open Quote Estimator →", href: "studio.html#estimator" },
      chips: [
        { q: "How much for a Discord bot?", label: "Discord bots?" },
        { q: "How much does web scraping cost?", label: "Web scraping?" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("net-lab")) return {
      greeting: "Testing TCP Handshakes, TLS 1.3 Diffie-Hellman, and the DDoS Token-Bucket Firewall? Explore the 7-Module Systems Lab & AI Lab next or grab Avinaba's CV!",
      primaryAction: { label: "Open Systems Lab →", href: "systems-lab.html" },
      chips: [
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Tell me about the AI & ML Lab", label: "AI & ML Lab" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" },
        { q: "What timezone is Avinaba in?", label: "IST Availability?" }
      ]
    };
    if (path.includes("shader-lab")) return {
      greeting: "Experimenting with 60 FPS WebGL GLSL Fragment Shaders? Visit the 21-Style WebGL Showcase or the 3D Cyber-Sanctuary next!",
      primaryAction: { label: "21-Style Works ↗", href: WORKS_URL, external: true },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" },
        { q: "What timezone is Avinaba in?", label: "IST Availability?" }
      ]
    };
    if (path.includes("systems-lab")) return {
      greeting: "Testing the 7-module OS & Systems Lab? Inspect CPU scheduling, Virtual Memory, x86 Assembly, VM-Exit, CrackMe, Intel VT-x/EPT 2-Stage Page Walking, and eBPF/Seccomp—or inspect tiny-kvm-vmm on GitHub!",
      primaryAction: { label: "tiny-kvm-vmm Repo ↗", href: "https://github.com/devil-monarch/tiny-kvm-vmm", external: true },
      chips: [
        { q: "Tell me about the KVM hypervisor and eBPF", label: "KVM / eBPF" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Tell me about the AI & ML Lab", label: "AI & ML Lab" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("ai-lab")) return {
      greeting: "Exploring the AI & ML Mini-Lab v2? Test Neural Net backprop, Transformer Attention, and the Digit Classifier—or download Avinaba's CV!",
      primaryAction: { label: "Book Call (.ics) ↓", downloadIcs: true },
      chips: [
        { q: "Where can I download Avinaba's CV?", label: "Download CV" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" },
        { q: "How much for a Discord bot?", label: "Discord bots?" },
        { q: "What timezone is Avinaba in?", label: "IST Availability?" }
      ]
    };
    if (path.includes("discord-bots")) return {
      greeting: "Looking to build a custom Python Discord bot? Ask about pricing, 24/7 Render hosting, or test the live interactive bot demo!",
      primaryAction: { label: "Try Live Bot Demo →", href: "studio.html#bot-demo" },
      chips: [
        { q: "How much for a Discord bot?", label: "Bot pricing?" },
        { q: "Can you host it 24/7?", label: "24/7 hosting?" },
        { q: "How do I pay?", label: "Payments?" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("web-scraping")) return {
      greeting: "Need clean CSV, Excel, JSON, or Google Sheets data from a website? Ask about dynamic JS scraping, Playwright, or get an instant quote!",
      primaryAction: { label: "Estimate Scraper Quote →", href: "studio.html#estimator" },
      chips: [
        { q: "How much does web scraping cost?", label: "Scraping cost?" },
        { q: "Can you scrape dynamic JS sites?", label: "Dynamic sites?" },
        { q: "How do I pay?", label: "Payments?" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("ui-ux")) return {
      greeting: "Exploring Figma UI/UX prototyping? Try all 4 live interactive UI/UX design systems & 21 WebGL aesthetics in the Works Showcase, or calculate an estimate!",
      primaryAction: { label: "21-Style Works ↗", href: WORKS_URL, external: true },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "What Figma deliverables do I get?", label: "Figma deliverables?" },
        { q: "How fast is delivery?", label: "Turnaround?" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    if (path.includes("studio")) return {
      greeting: "Welcome to the Client Studio! Use the Quote Estimator above, test /music or /ticket in the Discord simulator, or ask me anything.",
      primaryAction: { label: "Book Call (.ics) ↓", downloadIcs: true },
      chips: [
        { q: "How do I pay?", label: "Payments?" },
        { q: "Can you host it 24/7?", label: "24/7 hosting?" },
        { q: "What timezone is Avinaba in?", label: "IST Availability?" },
        { q: "Where can I download Avinaba's CV?", label: "Download CV" }
      ]
    };
    if (path.includes("games")) return {
      greeting: "Welcome to the 15-game Crimson Arcade! Need a custom browser game, interactive prototype, or Python automation? Ask away!",
      primaryAction: { label: "Open Quote Estimator →", href: "studio.html#estimator" },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "How much for a Discord bot?", label: "Discord bots?" },
        { q: "Tell me about the AI & ML Lab", label: "AI & ML Lab" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
    return {
      greeting: "Hi! I'm Avinaba's Client Concierge. Ask about Discord bots, web scraping, Figma UI/UX, the 21-Style Works showcase, KVM/eBPF labs, or press Ctrl+K to jump anywhere!",
      primaryAction: { label: "21-Style Works ↗", href: WORKS_URL, external: true },
      chips: [
        { q: "Tell me about the 21-Style Works showcase", label: "21-Style Works" },
        { q: "How much for a Discord bot?", label: "Discord bot price?" },
        { q: "How do I pay?", label: "How to pay?" },
        { q: "Can we book a discovery call?", label: "Book Call (.ics)" }
      ]
    };
  }

  function getConciergeReply(query) {
    const q = (query || "").toLowerCase();
    if (q.includes("21") || q.includes("works") || q.includes("style") || q.includes("showcase") || q.includes("book flip") || q.includes("dot matrix") || q.includes("hyperspace")) {
      return {
        text: "Avinaba's 21-Style Works Showcase (/works/) lets you switch live between 21 WebGL, GLSL shader, and editorial portfolio engines—including a 28k-particle 3D Face Bust, Dot Matrix Halftone, Hyperspace Tunnel, Record Wall, Book Flip, Warped Grid, plus a live Shader Mixer, Ambient Synth & X-Ray Telemetry!",
        actions: [
          { label: "Launch 21-Style Works ↗", href: WORKS_URL, external: true },
          { label: "3D Face Particles ↗", href: WORKS_URL + "#style=particle-disintegrate", external: true },
          { label: "Walkthrough Zoom ↗", href: WORKS_URL + "#style=walkthrough-zoom", external: true }
        ]
      };
    }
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
    if (q.includes("timezone") || q.includes("ist") || q.includes("kolkata") || q.includes("available") || q.includes("online") || (q.includes("time") && q.includes("zone"))) {
      const st = getKolkataStatus();
      return {
        text: `Avinaba is based in Kolkata, India (${st.subText}). Active hours are 9:00 AM – 11:00 PM IST, working remotely with clients worldwide.`,
        actions: [{ label: "Book Call (.ics) ↓", downloadIcs: true }, { label: "Copy Email", copyEmail: true }]
      };
    }
    if (q.includes("ide") || q.includes("pyodide") || q.includes("wasm")) {
      return {
        text: "MONARCH IDE runs real CPython 3.12 directly inside your browser via Pyodide WebAssembly—complete with Dijkstra routing, a pure Python Perceptron, data cleaner, and bot router presets!",
        actions: [{ label: "Launch Python IDE →", href: "ide.html" }, { label: "Enter 3D World →", href: "world.html" }]
      };
    }
    if (q.includes("world") || q.includes("3d") || q.includes("sanctuary") || q.includes("shader") || q.includes("glsl") || q.includes("shard") || q.includes("monolith")) {
      return {
        text: "Explore Avinaba's Three.js 3D Cyber-Sanctuary (9 holographic monoliths incl. KVM Core, live Radar, eBPF Dome Defense & 5 Monarch Shards), compile 60 FPS GLSL Shaders, or explore all 21 live WebGL aesthetics in /works/!",
        actions: [{ label: "Enter 3D World →", href: "world.html" }, { label: "21-Style Works ↗", href: WORKS_URL, external: true }, { label: "GPU Shader Studio →", href: "shader-lab.html" }]
      };
    }
    if (q.includes("network") || q.includes("tcp") || q.includes("tls") || q.includes("ddos") || q.includes("security")) {
      return {
        text: "Check out the Computer Networks & Security Lab featuring a live TCP 3-Way Handshake & Packet Loss simulator, TLS 1.3 Diffie-Hellman key exchange, and a Token-Bucket DDoS Firewall!",
        actions: [{ label: "Open Networks Lab →", href: "net-lab.html" }, { label: "Open Systems Lab →", href: "systems-lab.html" }]
      };
    }
    if (q.includes("ai") || q.includes("ml") || q.includes("neural") || q.includes("transformer") || q.includes("lab") || q.includes("degree")) {
      return {
        text: "Avinaba is pursuing B.Tech CSE (AI & ML) at Techno India University (7.87 CGPA). Explore his 5-module AI & ML Lab v2 (MLP, A*, K-Means, Transformer Attention, Digit Classifier), 7-module OS & Systems Lab (VT-x/EPT + eBPF/Seccomp), and Networks Lab!",
        actions: [{ label: "Open AI & ML Lab →", href: "ai-lab.html" }, { label: "Open Systems Lab →", href: "systems-lab.html" }, { label: "Download CV ↓", href: CV_URL, download: true }]
      };
    }
    if (q.includes("os") || q.includes("system") || q.includes("schedul") || q.includes("memory") || q.includes("paging") || q.includes("kernel") || q.includes("assembly") || q.includes("kvm") || q.includes("hypervisor") || q.includes("vt-x") || q.includes("ept") || q.includes("vmcs") || q.includes("virtualization") || q.includes("ebpf") || q.includes("seccomp") || q.includes("syscall")) {
      return {
        text: "Explore Avinaba's 7-module OS & Systems Lab (CPU Scheduler, Virtual Memory, x86 Debugger, VM-Exit, CrackMe, Intel VT-x/EPT 2-Stage Page Walker & eBPF/Seccomp Syscall Filter), boot MONARCH OS with its live eBPF Guard, or inspect his 16/64-bit Linux /dev/kvm C hypervisor repo!",
        actions: [
          { label: "Open Systems Lab →", href: "systems-lab.html" },
          { label: "tiny-kvm-vmm Repo ↗", href: "https://github.com/devil-monarch/tiny-kvm-vmm", external: true },
          { label: "Boot MONARCH OS →", href: "os.html" }
        ]
      };
    }
    if (q.includes("host") || q.includes("24/7") || q.includes("render") || q.includes("uptime")) {
      return {
        text: "Yes! Lightweight bots are deployed on Render (Singapore region) with an HTTP keep-alive endpoint + UptimeRobot 5-minute monitoring at $0/month, or onto your VPS (Railway, DigitalOcean, Hetzner).",
        actions: [{ label: "Inspect Architecture →", href: "discord-bots.html" }, { label: "Estimate Bot Quote →", href: "studio.html#estimator" }]
      };
    }
    if (q.includes("bot") || q.includes("discord")) {
      return {
        text: "Custom Python (discord.py 2.4) bots start at $30 for Basic (5 slash commands), $60 for Standard (tickets, moderation, SQLite, 24/7 cloud deploy), and $100+ for full custom suites.",
        actions: [{ label: "Try Live Bot Demo →", href: "studio.html#bot-demo" }, { label: "Quote Estimator →", href: "studio.html#estimator" }]
      };
    }
    if (q.includes("scrap") || q.includes("data") || q.includes("csv") || q.includes("sheet") || q.includes("playwright") || q.includes("dynamic")) {
      return {
        text: "Web scraping starts at $30 for static sites (BeautifulSoup) and $60 for dynamic JavaScript sites (Playwright + Pandas cleaning), delivered as Excel, CSV, JSON, or Google Sheets.",
        actions: [{ label: "Try Scraping Sandbox →", href: "web-scraping.html" }, { label: "Estimate Scraper →", href: "studio.html#estimator" }]
      };
    }
    if (q.includes("ui") || q.includes("ux") || q.includes("figma") || q.includes("design") || q.includes("deliverable") || q.includes("prototype")) {
      return {
        text: "Figma UI/UX packages start at $25 (3 screens) and $55 (up to 8 screens + clickable prototype + reusable color/type style guide + dev-ready CSS tokens). You can also inspect 4 live UI/UX Design Systems inside /works/!",
        actions: [
          { label: "UI/UX Playground →", href: "ui-ux.html" },
          { label: "4 Live UI/UX Systems ↗", href: WORKS_URL + "#ui-aurelia", external: true },
          { label: "Quote Estimator →", href: "studio.html#estimator" }
        ]
      };
    }
    if (q.includes("pay") || q.includes("fiverr") || q.includes("price") || q.includes("cost") || q.includes("inr") || q.includes("usd") || q.includes("quote")) {
      return {
        text: "You can order safely through Fiverr escrow (USD / card / PayPal) or pay directly for custom scopes in USD or INR. Use the interactive Quote Estimator to toggle USD ($) and INR (₹).",
        actions: [{ label: "Open Quote Estimator →", href: "studio.html#estimator" }, { label: "Order on Fiverr ↗", href: FIVERR_URL, external: true }]
      };
    }
    if (q.includes("fast") || q.includes("turnaround") || q.includes("delivery") || q.includes("long")) {
      return {
        text: "Standard turnaround is 2–4 days for most bots, scrapers, and starter Figma prototypes, or 5–7 days for larger systems. Rush priority (+25%) is also available.",
        actions: [{ label: "Calculate Timeline →", href: "studio.html#estimator" }, { label: "Copy Email", copyEmail: true }]
      };
    }
    if (q.includes("cv") || q.includes("resume") || q.includes("intern") || q.includes("hire") || q.includes("contact") || q.includes("email")) {
      return {
        text: `Avinaba is open to freelance builds and remote CSE (AI & ML) / Python / Systems internships! Grab his CV below or reach out at ${EMAIL}.`,
        actions: [{ label: "Download CV ↓", href: CV_URL, download: true }, { label: "Copy Email", copyEmail: true }, { label: "LinkedIn ↗", href: LINKEDIN_URL, external: true }]
      };
    }
    if (q.includes("game") || q.includes("arcade") || q.includes("drift") || q.includes("spindle") || q.includes("rush") || q.includes("ricochet")) {
      return {
        text: "Check out the Crimson Arcade with 15 playable browser games spanning Boss Rush, 3D Runner, Rhythm, Tower Defense, Twin-Stick Shooter, Drift Racer, Time-Loop Ghost Co-Op, and Mirror-Bounce Assassin!",
        actions: [{ label: "Open 15-Game Hub →", href: "games.html" }, { label: "Quote Web Prototype →", href: "studio.html#estimator" }]
      };
    }
    return {
      text: `Great question! You can estimate an exact budget & timeline in the Client Studio, explore all 21 interactive styles in /works/, download a Discovery Call invite (.ics), or email ${EMAIL} directly.`,
      actions: [{ label: "21-Style Works ↗", href: WORKS_URL, external: true }, { label: "Quote Estimator →", href: "studio.html#estimator" }, { label: "Book Call (.ics) ↓", downloadIcs: true }]
    };
  }

  function injectStyles() {
    document.querySelectorAll("#am-concierge-styles, #monarch-global-polish").forEach((el) => el.remove());
    const style = document.createElement("style");
    style.id = "am-concierge-styles";
    style.textContent = `
      /* --- FLOATING CONCIERGE, CLI, VOICE, CMD-K & JD MATCHER --- */
      .am-concierge-root{position:fixed;right:20px;bottom:20px;z-index:9990;display:flex;flex-direction:column;align-items:flex-end;gap:.65rem;font-family:"Inter",-apple-system,BlinkMacSystemFont,sans-serif}
      .am-concierge-root *{box-sizing:border-box}
      .am-fab-stack{display:flex;align-items:center;gap:.45rem;flex-wrap:wrap;justify-content:flex-end}
      .am-voice-toast{padding:.55rem .95rem;border-radius:12px;background:rgba(10,11,18,.95);border:1px solid rgba(239,68,68,.55);color:#fde68a;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.72rem;display:none;max-width:320px;box-shadow:0 16px 40px rgba(0,0,0,.72)}
      .am-voice-toast.show{display:block}
      .am-cli-fab{display:inline-flex;align-items:center;gap:.38rem;padding:.7rem .9rem;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(10,11,18,.92);color:#e2e8f0;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.73rem;font-weight:700;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 12px 30px rgba(0,0,0,.55);transition:all .2s ease}
      .am-cli-fab:hover,.am-cli-fab.listening{border-color:#ef4444;color:#fff;transform:translateY(-2px);background:rgba(220,38,38,.25)}
      .am-concierge-fab{display:inline-flex;align-items:center;gap:.52rem;padding:.7rem 1.1rem;border-radius:999px;border:1px solid rgba(239,68,68,.55);background:linear-gradient(135deg,#b91c1c,#dc2626 58%,#ef4444);color:#fff;font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.02em;cursor:pointer;box-shadow:0 14px 34px rgba(220,38,38,.45),0 6px 18px rgba(0,0,0,.55);transition:transform .2s ease,box-shadow .2s ease,filter .2s ease}
      .am-concierge-fab:hover{transform:translateY(-2px);filter:brightness(1.07);box-shadow:0 18px 40px rgba(220,38,38,.6)}
      .am-concierge-pulse{width:9px;height:9px;border-radius:50%;background:#34d399;box-shadow:0 0 10px #34d399;flex-shrink:0}
      .am-concierge-pulse.offhours{background:#f59e0b;box-shadow:0 0 10px #f59e0b}
      .am-concierge-panel{width:min(375px,calc(100vw - 28px));background:rgba(10,11,18,.96);border:1px solid rgba(255,255,255,.14);border-top:1px solid rgba(239,68,68,.65);border-radius:20px;overflow:hidden;box-shadow:0 28px 80px rgba(0,0,0,.82),0 0 40px rgba(220,38,38,.16);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);display:none;flex-direction:column;transform-origin:bottom right}
      .am-concierge-panel.open{display:flex;animation:amPopIn .2s cubic-bezier(.22,1,.36,1)}
      @keyframes amPopIn{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
      .am-concierge-head{padding:.85rem 1rem;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;gap:.6rem}
      .am-concierge-id{display:flex;align-items:center;gap:.65rem;min-width:0}
      .am-concierge-avatar{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#dc2626,#991b1b);border:1px solid rgba(254,202,202,.45);color:#fff;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.74rem;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
      .am-concierge-name{font-size:.86rem;font-weight:800;color:#f8fafc;line-height:1.2}
      .am-concierge-status{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.62rem;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .am-concierge-close{width:28px;height:28px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#cbd5e1;font-size:1rem;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .16s ease}
      .am-concierge-close:hover{background:rgba(220,38,38,.25);border-color:#ef4444;color:#fff}
      .am-tz-strip{padding:.48rem .95rem;background:rgba(255,255,255,.025);border-bottom:1px solid rgba(255,255,255,.07);display:flex;align-items:center;justify-content:space-between;gap:.5rem;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.62rem;color:#94a3b8}
      .am-ics-mini{border:1px solid rgba(239,68,68,.45);background:rgba(220,38,38,.18);color:#fecaca;font-family:inherit;font-size:.61rem;font-weight:700;padding:.22rem .58rem;border-radius:999px;cursor:pointer;white-space:nowrap;transition:all .16s ease}
      .am-ics-mini:hover{background:#dc2626;color:#fff}
      .am-concierge-log{padding:.9rem;max-height:255px;min-height:145px;overflow-y:auto;display:flex;flex-direction:column;gap:.65rem}
      .am-c-msg{max-width:90%;padding:.68rem .82rem;border-radius:14px;font-size:.78rem;line-height:1.5;word-break:break-word}
      .am-c-msg.bot{align-self:flex-start;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.09);color:#e2e8f0;border-bottom-left-radius:4px}
      .am-c-msg.user{align-self:flex-end;background:linear-gradient(135deg,#b91c1c,#dc2626);color:#fff;border-bottom-right-radius:4px}
      .am-c-msg-links{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.55rem}
      .am-c-action-link{display:inline-flex;align-items:center;gap:.25rem;padding:.3rem .65rem;border-radius:999px;border:1px solid rgba(239,68,68,.45);background:rgba(220,38,38,.16);color:#fecaca;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.65rem;font-weight:600;text-decoration:none;cursor:pointer;transition:all .16s ease}
      .am-c-action-link:hover{background:#dc2626;border-color:#ef4444;color:#fff}
      .am-concierge-chips{padding:.5rem .9rem .6rem;border-top:1px solid rgba(255,255,255,.07);display:flex;flex-wrap:wrap;gap:.38rem;background:rgba(255,255,255,.02)}
      .am-c-chip{border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.04);color:#cbd5e1;font-family:inherit;font-size:.7rem;font-weight:500;padding:.32rem .66rem;border-radius:999px;cursor:pointer;transition:all .16s ease}
      .am-c-chip:hover{border-color:#ef4444;background:rgba(220,38,38,.18);color:#fff}
      .am-concierge-form{display:flex;align-items:center;gap:.45rem;padding:.65rem .8rem;border-top:1px solid rgba(255,255,255,.08);background:#06070c}
      .am-concierge-input{flex:1;min-width:0;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#fff;font-family:inherit;font-size:.78rem;padding:.5rem .72rem;border-radius:10px;outline:none;transition:border-color .16s ease}
      .am-concierge-input:focus{border-color:#ef4444}
      .am-concierge-send{border:none;background:linear-gradient(135deg,#dc2626,#ef4444);color:#fff;font-family:inherit;font-size:.76rem;font-weight:700;padding:.52rem .88rem;border-radius:10px;cursor:pointer;flex-shrink:0;transition:filter .16s ease}
      .am-concierge-send:hover{filter:brightness(1.1)}
      .am-term-backdrop{position:fixed;inset:0;z-index:10000;background:rgba(3,4,8,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px;font-family:"JetBrains Mono",ui-monospace,monospace}
      .am-term-backdrop.open{display:flex}
      .am-term-win{width:min(760px,100%);max-height:86vh;background:#07080e;border:1px solid rgba(255,255,255,.15);border-top:1px solid rgba(239,68,68,.65);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 32px 90px rgba(0,0,0,.88),0 0 48px rgba(220,38,38,.16)}
      .am-term-bar{display:flex;align-items:center;justify-content:space-between;padding:.72rem 1rem;background:#0e1019;border-bottom:1px solid rgba(255,255,255,.08)}
      .am-term-dots{display:flex;gap:6px}
      .am-term-dots span{width:10px;height:10px;border-radius:50%}
      .am-term-title{font-size:.72rem;color:#94a3b8}
      .am-term-body{flex:1;padding:1rem 1.15rem;overflow-y:auto;min-height:300px;max-height:52vh;font-size:.78rem;line-height:1.62;color:#e2e8f0}
      .am-term-line{margin-bottom:.45rem;white-space:pre-wrap;word-break:break-word}
      .am-term-prompt{color:#ef4444;font-weight:700}
      .am-term-out-accent{color:#6ee7b7}
      .am-term-out-gold{color:#fde68a}
      .am-term-out-muted{color:#94a3b8}
      .am-term-quick{display:flex;flex-wrap:wrap;gap:.38rem;padding:.55rem 1rem;border-top:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02)}
      .am-term-chip{border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.04);color:#fca5a5;font-family:inherit;font-size:.68rem;padding:.25rem .6rem;border-radius:6px;cursor:pointer;transition:all .16s ease}
      .am-term-chip:hover{border-color:#ef4444;background:rgba(220,38,38,.2);color:#fff}
      .am-term-form{display:flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border-top:1px solid rgba(255,255,255,.08);background:#05060a}
      .am-term-input{flex:1;min-width:0;border:none;background:transparent;color:#fff;font-family:inherit;font-size:.8rem;outline:none}
      .am-cmd-backdrop{position:fixed;inset:0;z-index:10010;background:rgba(3,4,8,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:flex-start;justify-content:center;padding:9vh 16px 16px;font-family:"Inter",-apple-system,BlinkMacSystemFont,sans-serif}
      .am-cmd-backdrop.open{display:flex}
      .am-cmd-box{width:min(620px,100%);background:rgba(11,12,18,.97);border:1px solid rgba(255,255,255,.16);border-top:1px solid rgba(239,68,68,.65);border-radius:18px;overflow:hidden;box-shadow:0 32px 95px rgba(0,0,0,.9),0 0 42px rgba(220,38,38,.16)}
      .am-cmd-head{display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.08)}
      .am-cmd-input{flex:1;background:transparent;border:none;outline:none;color:#fff;font-size:.92rem;font-family:inherit}
      .am-cmd-list{max-height:380px;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:3px}
      .am-cmd-item{width:100%;text-align:left;padding:10px 12px;border-radius:11px;border:1px solid transparent;background:transparent;color:#e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;transition:all .12s ease}
      .am-cmd-item.selected,.am-cmd-item:hover{background:rgba(220,38,38,.18);border-color:rgba(239,68,68,.45);color:#fff}
      .am-cmd-tag{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.62rem;color:#94a3b8;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.06);flex-shrink:0}
      .am-cmd-tag.works-tag{background:rgba(103,232,249,.14);color:#67e8f9;border:1px solid rgba(103,232,249,.32)}
      .am-cmd-foot{padding:8px 14px;border-top:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:.64rem;color:#71717a;background:#06070c}
      @media(max-width:560px){.am-concierge-root{right:10px;bottom:10px}.am-tz-strip{flex-direction:column;align-items:flex-start}.am-cli-fab{padding:.62rem .74rem;font-size:.68rem}.am-concierge-fab{padding:.62rem .92rem;font-size:.74rem}}

      /* --- 1. SMOOTH SEMI-TRANSPARENT OBSIDIAN & BLEEDING CRIMSON HEADLINES --- */
      header.scene-hero .scene-vignette,.scene-vignette{z-index:2!important}
      header.scene-hero .scene-fog,.scene-fog{z-index:3!important;opacity:.48!important}
      header.scene-hero .scene-title-layer,.scene-title-layer{z-index:8!important;opacity:1!important;mix-blend-mode:normal!important;isolation:isolate!important;pointer-events:none!important}
      header.scene-hero .scene-hud,.scene-hud{z-index:12!important}
      header.scene-hero .scene-kicker,.scene-kicker{
        display:inline-flex!important;align-items:center!important;padding:6px 16px!important;border-radius:999px!important;
        background:rgba(12,6,9,.72)!important;border:1px solid rgba(220,38,38,.45)!important;
        backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;
        color:#fda4af!important;opacity:1!important;text-shadow:0 0 12px rgba(220,38,38,.8)!important;
        box-shadow:0 8px 26px rgba(0,0,0,.65),0 0 18px rgba(220,38,38,.22)!important
      }
      header.scene-hero .scene-giant-title,h1.scene-giant-title,.scene-giant-title{
        background-image:linear-gradient(
          180deg,
          rgba(255,215,220,.20) 0%,
          rgba(16,6,10,.62) 26%,
          rgba(125,14,24,.74) 56%,
          rgba(220,38,38,.86) 82%,
          rgba(14,3,6,.76) 100%
        )!important;
        background-size:100% 100%!important;
        background-color:transparent!important;
        -webkit-background-clip:text!important;
        background-clip:text!important;
        -webkit-text-fill-color:transparent!important;
        color:transparent!important;
        -webkit-text-stroke:0px transparent!important;
        -webkit-text-stroke-width:0px!important;
        -webkit-text-stroke-color:transparent!important;
        text-shadow:none!important;
        mix-blend-mode:normal!important;
        opacity:.94!important;
        filter:
          drop-shadow(0 5px 12px rgba(0,0,0,.85))
          drop-shadow(0 12px 26px rgba(220,38,38,.58))
          drop-shadow(0 0 18px rgba(239,68,68,.35))!important;
        animation:amCrimsonBleed 3.8s ease-in-out infinite alternate!important
      }
      @keyframes amCrimsonBleed{
        0%{filter:drop-shadow(0 5px 12px rgba(0,0,0,.85)) drop-shadow(0 10px 22px rgba(200,28,34,.52)) drop-shadow(0 0 14px rgba(220,38,38,.3))}
        100%{filter:drop-shadow(0 5px 12px rgba(0,0,0,.88)) drop-shadow(0 14px 32px rgba(239,68,68,.78)) drop-shadow(0 0 24px rgba(220,38,38,.48))}
      }

      /* --- 2. ROCK-SOLID DROPDOWNS (SERVICES + LABS) --- */
      .cine-nav,.cine-nav .container,.cine-nav .nav-inner,.cine-nav .nav-links{overflow:visible!important}
      .cine-nav{z-index:9995!important}
      .nav-dropdown,.nav-drop{position:relative!important;display:inline-flex!important;align-items:center!important}
      .nav-dropdown::after,.nav-drop::after{content:"";position:absolute;left:-16px;right:-16px;top:100%;height:20px;background:transparent;pointer-events:auto}
      .nav-drop-menu,.nav-dropdown-menu{
        position:absolute!important;top:calc(100% + 10px)!important;left:50%!important;
        transform:translateX(-50%) translateY(6px)!important;
        display:flex!important;flex-direction:column!important;gap:4px!important;
        min-width:235px!important;width:max-content!important;height:auto!important;max-height:80vh!important;overflow-y:auto!important;
        padding:8px!important;border-radius:16px!important;
        background:rgba(9,10,16,.97)!important;border:1px solid rgba(255,255,255,.14)!important;
        box-shadow:0 22px 50px rgba(0,0,0,.8),0 0 24px rgba(220,38,38,.14)!important;
        backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important;
        opacity:0!important;visibility:hidden!important;pointer-events:none!important;z-index:100000!important;
        transition:opacity .18s ease,transform .18s ease,visibility .18s ease!important
      }
      .nav-dropdown:hover .nav-drop-menu,.nav-dropdown.is-open .nav-drop-menu,
      .nav-drop:hover .nav-drop-menu,.nav-drop.is-open .nav-drop-menu,
      .nav-dropdown:hover .nav-dropdown-menu,.nav-dropdown.is-open .nav-dropdown-menu{
        opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateX(-50%) translateY(0)!important
      }
      .nav-drop-menu a,.nav-dropdown-menu a{
        display:flex!important;align-items:center!important;justify-content:space-between!important;
        width:100%!important;padding:9px 12px!important;border-radius:10px!important;
        white-space:nowrap!important;font-size:.84rem!important;color:#d4d4d8!important;text-decoration:none!important;
        transition:background .16s ease,color .16s ease!important
      }
      .nav-drop-menu a:hover,.nav-dropdown-menu a:hover{background:rgba(220,38,38,.2)!important;color:#fff!important}

      /* --- 3. SCROLL REVEAL & CRIMSON SPOTLIGHT --- */
      .monarch-reveal{opacity:0;transform:translateY(24px);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
      .monarch-reveal.is-visible{opacity:1;transform:translateY(0)}
      .monarch-spot{position:relative;overflow:hidden;transition:border-color .25s ease,box-shadow .25s ease}
      .monarch-spot::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .25s ease;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(220,38,38,.15),transparent 60%);z-index:0}
      .monarch-spot:hover::before{opacity:1}
      .monarch-spot:hover{border-color:rgba(239,68,68,.45)!important;box-shadow:0 18px 45px rgba(220,38,38,.12)!important}
      .monarch-spot>*{position:relative;z-index:1}
    `;
    document.head.appendChild(style);
  }

  function enhanceNavDropdowns() {
    const allDropdowns = Array.from(document.querySelectorAll(".nav-dropdown, .nav-drop"));
    allDropdowns.forEach((dd) => {
      if (dd.dataset.amDropBound) return;
      dd.dataset.amDropBound = "1";
      let closeTimer = null;

      const openMenu = () => {
        clearTimeout(closeTimer);
        allDropdowns.forEach((other) => { if (other !== dd) other.classList.remove("is-open"); });
        dd.classList.add("is-open");
      };
      const scheduleClose = () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => dd.classList.remove("is-open"), 280);
      };

      dd.addEventListener("mouseenter", openMenu);
      dd.addEventListener("mouseleave", scheduleClose);

      const trigger = dd.querySelector(".nav-drop-trigger, .nav-drop-btn, button, a");
      if (trigger) {
        trigger.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const willOpen = !dd.classList.contains("is-open");
          allDropdowns.forEach((other) => other.classList.remove("is-open"));
          if (willOpen) dd.classList.add("is-open");
        });
      }
      document.addEventListener("click", (e) => {
        if (!dd.contains(e.target)) dd.classList.remove("is-open");
      });
    });
  }

  function enhanceInteractiveMotion() {
    const revealTargets = document.querySelectorAll(
      "main section:not(.reveal), main article:not(.reveal), .sys-panel, .lab-panel, .net-panel, .game-card"
    );
    if ("IntersectionObserver" in window && revealTargets.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -25px 0px" }
      );
      revealTargets.forEach((el) => {
        if (el.classList.contains("hidden")) return;
        el.classList.add("monarch-reveal");
        io.observe(el);
      });
    }

    document
      .querySelectorAll(".sys-panel, .lab-panel, .net-panel, .game-card, main article, aside")
      .forEach((card) => {
        if (card.classList.contains("spotlight") || card.dataset.amSpotBound) return;
        card.dataset.amSpotBound = "1";
        card.classList.add("monarch-spot");
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        });
      });
  }

  function mountConcierge() {
    try {
      if (!document.body) { setTimeout(mountConcierge, 50); return; }
      if (document.getElementById("amConciergeRoot")) return;

      injectStyles();
      enhanceNavDropdowns();
      enhanceInteractiveMotion();
      document.querySelectorAll(".scene-giant-title").forEach((el) => {
        el.style.setProperty("-webkit-text-stroke", "0px transparent", "important");
        el.style.setProperty("-webkit-text-stroke-width", "0px", "important");
        el.style.setProperty("color", "transparent", "important");
      });
      initPWA();

      const ctx = getPageContext();
      const initStatus = getKolkataStatus();

      const root = document.createElement("div");
      root.className = "am-concierge-root";
      root.id = "amConciergeRoot";
      root.innerHTML = `
        <div class="am-voice-toast" id="amVoiceToast" role="status" aria-live="polite">Listening...</div>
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
            <input type="text" class="am-concierge-input" id="amConciergeInput" placeholder="Ask about 21 styles, pricing, bots, KVM, eBPF, IST..." autocomplete="off" />
            <button type="submit" class="am-concierge-send">Ask</button>
          </form>
        </div>
        <div class="am-fab-stack">
          <button type="button" class="am-cli-fab" id="amVoiceFab" title="Voice Control">🎙️</button>
          <button type="button" class="am-cli-fab" id="amJdFab" title="Recruiter Job Description Matcher">🎯 JD Match</button>
          <button type="button" class="am-cli-fab" id="amCmdFab" title="Cross-Site Command Palette (Ctrl + K)"><span style="color:#f59e0b;">⌘K</span></button>
          <button type="button" class="am-cli-fab" id="amCliFab" title="Open Interactive Linux Terminal (Alt + T)"><span style="color:#ef4444;">&gt;_</span> CLI</button>
          <button type="button" class="am-concierge-fab" id="amConciergeFab" aria-expanded="false" aria-controls="amConciergePanel">
            <span class="am-concierge-pulse ${initStatus.isOnline ? "" : "offhours"}" id="amFabPulse" aria-hidden="true"></span>
            <span>Quick Ask</span>
          </button>
        </div>
      `;
      document.body.appendChild(root);

      const jdBackdrop = document.createElement("div");
      jdBackdrop.className = "am-cmd-backdrop";
      jdBackdrop.id = "amJdBackdrop";
      jdBackdrop.setAttribute("role", "dialog");
      jdBackdrop.setAttribute("aria-label", "Recruiter Job Description Matcher");
      jdBackdrop.innerHTML = `
        <div class="am-cmd-box" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#fca5a5;">RECRUITER TOOL // ZERO-BACKEND</div>
              <div style="font-size:1.12rem;font-weight:800;color:#fff;">Job Description → Portfolio Matcher</div>
            </div>
            <button type="button" class="am-concierge-close" id="amJdClose" aria-label="Close JD Matcher">×</button>
          </div>
          <textarea id="amJdInput" rows="4" placeholder="Paste any internship or job description (e.g., Python Backend, AI/ML Intern, Systems C/Linux/KVM/eBPF, TCP/IP Networking, Frontend WebGL/UI-UX)..." style="width:100%;padding:10px;border-radius:12px;background:#05060a;border:1px solid rgba(255,255,255,0.14);color:#e2e8f0;font-family:'JetBrains Mono',monospace;font-size:0.75rem;outline:none;resize:vertical;"></textarea>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button type="button" id="amJdAnalyzeBtn" style="flex:1;padding:10px;border-radius:999px;border:none;background:linear-gradient(135deg,#b91c1c,#ef4444);color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer;">Analyze Match %</button>
            <button type="button" id="amJdSampleBtn" style="padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.05);color:#cbd5e1;font-family:'JetBrains Mono',monospace;font-size:0.7rem;cursor:pointer;">Sample JD</button>
          </div>
          <div id="amJdResult" style="display:none;margin-top:14px;padding:14px;border-radius:14px;background:#06070c;border:1px solid rgba(16,185,129,0.4);"></div>
        </div>
      `;
      document.body.appendChild(jdBackdrop);

      const termBackdrop = document.createElement("div");
      termBackdrop.className = "am-term-backdrop";
      termBackdrop.id = "amTermBackdrop";
      termBackdrop.setAttribute("role", "dialog");
      termBackdrop.setAttribute("aria-label", "Avinaba Interactive Linux Terminal");
      termBackdrop.innerHTML = `
        <div class="am-term-win">
          <div class="am-term-bar">
            <div class="am-term-dots"><span style="background:#ef4444;"></span><span style="background:#f59e0b;"></span><span style="background:#10b981;"></span></div>
            <span class="am-term-title">avinaba@devil-monarch:~ (zsh • Alt+T)</span>
            <button type="button" class="am-concierge-close" id="amTermClose" aria-label="Close terminal">×</button>
          </div>
          <div class="am-term-body" id="amTermBody"></div>
          <div class="am-term-quick" id="amTermQuick">
            <button type="button" class="am-term-chip" data-tcmd="neofetch">neofetch</button>
            <button type="button" class="am-term-chip" data-tcmd="ls projects">ls projects</button>
            <button type="button" class="am-term-chip" data-tcmd="open works">open works</button>
            <button type="button" class="am-term-chip" data-tcmd="style random">style random</button>
            <button type="button" class="am-term-chip" data-tcmd="open systems-lab">open systems-lab</button>
            <button type="button" class="am-term-chip" data-tcmd="open world">open world</button>
            <button type="button" class="am-term-chip" data-tcmd="open os">open os</button>
            <button type="button" class="am-term-chip" data-tcmd="sudo hire">sudo hire</button>
          </div>
          <form class="am-term-form" id="amTermForm">
            <span class="am-term-prompt">avinaba@arch:~$</span>
            <input type="text" class="am-term-input" id="amTermInput" placeholder="Type 'help', 'neofetch', 'open works', 'style dot-matrix', 'sudo hire'..." autocomplete="off" spellcheck="false" />
          </form>
        </div>
      `;
      document.body.appendChild(termBackdrop);

      const cmdBackdrop = document.createElement("div");
      cmdBackdrop.className = "am-cmd-backdrop";
      cmdBackdrop.id = "amCmdBackdrop";
      cmdBackdrop.setAttribute("role", "dialog");
      cmdBackdrop.setAttribute("aria-label", "Cross-Site Global Command Palette");
      cmdBackdrop.innerHTML = `
        <div class="am-cmd-box">
          <div class="am-cmd-head">
            <span style="color:#ef4444;font-family:'JetBrains Mono',monospace;font-weight:700;">⌘K</span>
            <input type="text" class="am-cmd-input" id="amCmdInput" placeholder="Search 21 /works/ Styles, KVM, eBPF, 3D World, Python IDE, Monarch OS, 15 Games..." autocomplete="off" />
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#71717a;">ESC</span>
          </div>
          <div class="am-cmd-list" id="amCmdList"></div>
          <div class="am-cmd-foot">
            <span>↑↓ Navigate • Enter to Run</span>
            <span>MONARCH CROSS-SITE PALETTE (OG + 21 STYLES)</span>
          </div>
        </div>
      `;
      document.body.appendChild(cmdBackdrop);

      const panel = document.getElementById("amConciergePanel");
      const fab = document.getElementById("amConciergeFab");
      const cliFab = document.getElementById("amCliFab");
      const cmdFab = document.getElementById("amCmdFab");
      const voiceFab = document.getElementById("amVoiceFab");
      const jdFab = document.getElementById("amJdFab");
      const voiceToast = document.getElementById("amVoiceToast");
      const closeBtn = document.getElementById("amConciergeClose");
      const log = document.getElementById("amConciergeLog");
      const chipsWrap = document.getElementById("amConciergeChips");
      const form = document.getElementById("amConciergeForm");
      const input = document.getElementById("amConciergeInput");
      const statusEl = document.getElementById("amConciergeStatus");
      const tzCompareEl = document.getElementById("amTzCompare");
      const fabPulse = document.getElementById("amFabPulse");
      const quickIcsBtn = document.getElementById("amQuickIcsBtn");

      let voiceToastTimer = null;
      function showVoiceToast(msg) {
        if (!voiceToast) return;
        voiceToast.textContent = msg;
        voiceToast.classList.add("show");
        clearTimeout(voiceToastTimer);
        voiceToastTimer = setTimeout(() => voiceToast.classList.remove("show"), 3200);
      }

      function refreshClock() {
        const st = getKolkataStatus();
        if (statusEl) statusEl.textContent = st.badgeText;
        if (tzCompareEl) tzCompareEl.textContent = st.subText;
        if (fabPulse) fabPulse.classList.toggle("offhours", !st.isOnline);
      }
      setInterval(refreshClock, 30000);

      function setOpen(open) {
        if (!panel || !fab) return;
        panel.classList.toggle("open", open);
        fab.setAttribute("aria-expanded", String(open));
        if (open) {
          jdBackdrop.classList.remove("open");
          cmdBackdrop.classList.remove("open");
          termBackdrop.classList.remove("open");
          refreshClock();
          setTimeout(() => { if (input) input.focus(); }, 40);
        }
      }

      function setJdOpen(open) {
        jdBackdrop.classList.toggle("open", open);
        if (open) {
          setOpen(false);
          cmdBackdrop.classList.remove("open");
          termBackdrop.classList.remove("open");
        }
      }

      if (quickIcsBtn) {
        quickIcsBtn.addEventListener("click", () => {
          const ok = downloadDiscoveryCallICS();
          quickIcsBtn.textContent = ok ? "Invite Saved ✓" : "Email Me";
          setTimeout(() => { quickIcsBtn.textContent = "Book Call (.ics)"; }, 2200);
        });
      }

      if (voiceFab) {
        voiceFab.addEventListener("click", () => {
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SR) { showVoiceToast("Voice API unsupported in this browser — press ⌘K!"); return; }
          try {
            const rec = new SR();
            rec.lang = "en-US";
            rec.interimResults = false;
            voiceFab.classList.add("listening");
            showVoiceToast("🎙️ Listening... Say 'Open Works', 'Dot Matrix', 'Boot Monarch OS', or 'Systems Lab'");
            rec.onresult = (e) => showVoiceToast(executeVoiceTranscript(e.results[0][0].transcript));
            rec.onerror = () => showVoiceToast("Voice capture cancelled.");
            rec.onend = () => voiceFab.classList.remove("listening");
            rec.start();
          } catch (_err) { voiceFab.classList.remove("listening"); }
        });
      }

      const jdInput = document.getElementById("amJdInput");
      const jdResult = document.getElementById("amJdResult");
      if (jdFab) jdFab.addEventListener("click", () => setJdOpen(true));
      document.getElementById("amJdClose").addEventListener("click", () => setJdOpen(false));
      jdBackdrop.addEventListener("click", (e) => { if (e.target === jdBackdrop) setJdOpen(false); });
      document.getElementById("amJdSampleBtn").addEventListener("click", () => {
        jdInput.value = "Seeking a Computer Science Intern with strong Python, Machine Learning (Neural Networks/Transformers), Linux/C Operating Systems, KVM/VT-x Hypervisor Virtualization, eBPF/Seccomp Security, TCP/IP Networking, and interactive 3D WebGL / UI-UX frontend skills.";
      });
      document.getElementById("amJdAnalyzeBtn").addEventListener("click", () => {
        const res = analyzeJobDescription(jdInput.value);
        const chips = res.matches.map((m) => `<a href="${m.proof}" ${m.external ? 'target="_blank" rel="noopener noreferrer"' : ""} style="display:inline-block;padding:4px 9px;border-radius:999px;background:rgba(220,38,38,0.18);border:1px solid rgba(239,68,68,0.45);color:#fecaca;font-family:'JetBrains Mono',monospace;font-size:0.66rem;text-decoration:none;margin:3px;">✓ ${m.label} →</a>`).join("");
        jdResult.style.display = "block";
        jdResult.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:#6ee7b7;font-weight:700;">PORTFOLIO MATCH SCORE</span>
            <strong style="font-family:'JetBrains Mono',monospace;font-size:1.4rem;color:#fde68a;">${res.score}%</strong>
          </div>
          <div style="margin-bottom:10px;">${chips || "<span style='font-size:0.75rem;color:#94a3b8;'>General Full-Stack & CSE Match</span>"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;line-height:1.5;margin-bottom:10px;">${res.pitch}</div>
          <button type="button" id="amCopyPitchBtn" style="padding:7px 14px;border-radius:999px;border:1px solid rgba(16,185,129,0.5);background:rgba(16,185,129,0.18);color:#6ee7b7;font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:700;cursor:pointer;">Copy Tailored Pitch</button>
        `;
        document.getElementById("amCopyPitchBtn").addEventListener("click", (ev) => {
          copyTextSafe(res.pitch, () => { ev.target.textContent = "Pitch Copied ✓"; });
        });
      });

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
              btn.addEventListener("click", () => copyTextSafe(EMAIL, () => { btn.textContent = "Copied Email ✓"; }));
              row.appendChild(btn);
            } else if (act.downloadIcs) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "am-c-action-link";
              btn.textContent = act.label;
              btn.addEventListener("click", () => { downloadDiscoveryCallICS(); btn.textContent = ".ics Downloaded ✓"; });
              row.appendChild(btn);
            } else if (act.href) {
              const a = document.createElement("a");
              a.className = "am-c-action-link";
              a.href = act.href;
              a.textContent = act.label;
              if (act.download) a.setAttribute("download", "");
              if (act.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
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
        setTimeout(() => addMsg("bot", reply.text, reply.actions), 120);
      }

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

      // Linux Terminal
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
          setJdOpen(false);
          cmdBackdrop.classList.remove("open");
          if (!termBody.childElementCount) {
            termPrint("DEVIL-MONARCH OS v3.5 // Systems, KVM/VT-x, eBPF, AI/ML & 21-Style Works Shell", "am-term-out-gold");
            termPrint("Type 'help', 'open works', 'style random', or click any command chip below.", "am-term-out-muted");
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
            "  ls projects      -> List all labs, 21-Style Works, 3D world, IDE & games",
            "  style <name|random> -> Jump straight into any of the 21 /works/ WebGL styles",
            "  cat skills.json  -> Dump structured JSON of technical skills",
            "  play drift|spindle|rush|vanguard|echo|ricochet -> Launch arcade game",
            "  open works|world|ide|net|shader|os|ai-lab|systems-lab|studio|games -> Navigate",
            "  book             -> Download 1-click Discovery Call (.ics)",
            "  sudo hire        -> Recruiter & freelance fast-track",
            "  clear / exit     -> Clear terminal or close shell"
          ].join("\n"), "am-term-out-muted");
        } else if (lower === "whoami") {
          const st = getKolkataStatus();
          termPrint(`Avinaba Maity — B.Tech CSE (AI & ML), Techno India University (7.87 CGPA)\nLocation: Kolkata, India • ${st.badgeText}\nFocus: Linux KVM Hypervisors, eBPF/Seccomp, Low-Level C/x86, Python Automation, Pyodide WASM, Figma UI/UX & 21-Style WebGL`, "am-term-out-accent");
        } else if (lower === "neofetch") {
          termPrint([
            "    /\\      avinaba@devil-monarch",
            "   /  \\     -------------------------",
            "  / /\\ \\    OS: MONARCH OS v3.5 (Arch/Hyprland Web + eBPF Guard)",
            " / ____ \\   Degree: B.Tech CSE (AI & ML) • 7.87 CGPA",
            "/_/    \\_\\  Langs: Python, C, C++, Java, SQL, x86-64 Asm, GLSL",
            "            Labs: 7-Mod OS/Kernel (VT-x/EPT + eBPF), AI v2, Net Lab, WASM IDE",
            "            Showcase: /works/ (21 Live WebGL Styles + 4 UI/UX Design Systems)",
            "            Repos: tiny-kvm-vmm (16/64-bit), my-malloc-c, tiny-x86-bootloader",
            "            3D/Arcade: 9-Monolith Cyber-Sanctuary + 15 Offline PWA Games"
          ].join("\n"), "am-term-out-gold");
        } else if (lower === "ls" || lower === "ls projects") {
          termPrint([
            "drwxr-xr-x  /works/            # 21 Live WebGL & UI/UX Styles (PWA + X-Ray Mixer)",
            "drwxr-xr-x  world.html         # 3D Sanctuary (9 Monoliths, Radar, eBPF Dome & Shards)",
            "drwxr-xr-x  os.html            # MONARCH OS Desktop + Native eBPF Guard + GitHub Pulse",
            "drwxr-xr-x  ide.html           # Real CPython 3.12 WebAssembly Runner",
            "drwxr-xr-x  ai-lab.html        # 5 Modules: MLP, A*, K-Means, Transformer & Digit Net",
            "drwxr-xr-x  systems-lab.html   # 7 Modules: CPU, MMU, x86, VM-Exit, CrackMe, VT-x & eBPF",
            "drwxr-xr-x  net-lab.html       # 3 Modules: TCP Handshake, TLS 1.3 DH & DDoS Firewall",
            "drwxr-xr-x  shader-lab.html    # 60 FPS WebGL GLSL Raymarching Studio",
            "drwxr-xr-x  studio.html        # Quote Estimator (USD/INR) & Bot Simulator",
            "drwxr-xr-x  games.html         # 15 Playable HTML5/Three.js Browser Games"
          ].join("\n"), "am-term-out-accent");
        } else if (lower.startsWith("style ")) {
          const q = lower.slice(6).trim();
          if (q === "random" || q === "shuffle") {
            const pick = WORKS_STYLES[Math.floor(Math.random() * WORKS_STYLES.length)];
            termPrint(`Launching /works/ -> [${pick[0]}] ${pick[1]}...`, "am-term-out-gold");
            setTimeout(() => openWorksStyle(pick[2]), 260);
          } else {
            const found = WORKS_STYLES.find(([num, name, id]) =>
              num === q || id.includes(q) || name.toLowerCase().includes(q)
            );
            if (found) {
              termPrint(`Launching /works/ -> [${found[0]}] ${found[1]}...`, "am-term-out-gold");
              setTimeout(() => openWorksStyle(found[2]), 260);
            } else {
              termPrint("Try: style random | style 05 | style dot-matrix | style hyperspace | style book-flip | style warped", "am-term-out-muted");
            }
          }
        } else if (lower === "cat skills.json") {
          termPrint(JSON.stringify({
            languages: ["Python", "C", "C++", "Java", "JavaScript", "SQL", "x86-64 Assembly (NASM)", "GLSL"],
            automation_cloud: ["discord.py", "Playwright", "BeautifulSoup", "Pandas", "Pyodide WASM", "Render"],
            ai_ml_cs: ["Neural Networks", "Transformer Attention", "Operating Systems", "Linux KVM (16/64-Bit)", "Intel VT-x & EPT", "eBPF / Seccomp-BPF", "TCP/TLS Networks", "Linux"],
            design_web: ["Figma", "Design Systems", "21-Style WebGL Showcase", "Three.js", "WebGL Shaders", "PWA"]
          }, null, 2), "am-term-out-muted");
        } else if (lower.startsWith("play ")) {
          const g = lower.split(/\s+/)[1];
          const map = {
            drift: "crimson_drift.html", spindle: "crimson_spindle.html", rush: "crimson_rush.html",
            pulse: "crimson_pulse.html", citadel: "crimson_citadel.html", breaker: "crimson_breaker.html",
            deck: "crimson_deck.html", orbit: "crimson_orbit.html", vanguard: "crimson_vanguard.html",
            apex: "crimson_apex.html", phantom: "crimson_phantom.html", tetra: "crimson_tetra.html",
            serpent: "crimson_serpent.html", echo: "crimson_echo.html", ricochet: "crimson_ricochet.html"
          };
          if (map[g]) {
            termPrint(`Launching ${map[g]}...`, "am-term-out-gold");
            setTimeout(() => { window.location.href = map[g]; }, 300);
          } else {
            termPrint("Try: play drift | rush | vanguard | echo | ricochet | pulse | deck", "am-term-out-muted");
          }
        } else if (lower.startsWith("open ")) {
          const p = lower.split(/\s+/)[1];
          if (p === "works" || p === "showcase" || p === "styles" || p === "21") {
            termPrint(`Opening ${WORKS_URL} ...`, "am-term-out-gold");
            setTimeout(() => openWorksStyle(""), 260);
            return;
          }
          const map = {
            world: "world.html", "3d": "world.html", ide: "ide.html", python: "ide.html",
            net: "net-lab.html", "net-lab": "net-lab.html", shader: "shader-lab.html", shaders: "shader-lab.html",
            os: "os.html", monarch: "os.html", "ai-lab": "ai-lab.html", lab: "ai-lab.html",
            "systems-lab": "systems-lab.html", systems: "systems-lab.html", kvm: "systems-lab.html",
            ebpf: "systems-lab.html", seccomp: "systems-lab.html",
            studio: "studio.html", bots: "discord-bots.html", scraping: "web-scraping.html",
            uiux: "ui-ux.html", games: "games.html", home: "index.html"
          };
          if (map[p]) {
            termPrint(`Navigating to ${map[p]}...`, "am-term-out-gold");
            setTimeout(() => { window.location.href = map[p]; }, 280);
          } else {
            termPrint("Pages: works | world | ide | net | shader | os | ai-lab | systems-lab | ebpf | studio | games | home", "am-term-out-muted");
          }
        } else if (lower === "book") {
          downloadDiscoveryCallICS();
          termPrint("✓ Downloaded avinaba-maity-discovery-call.ics (6:00 PM IST slot).", "am-term-out-accent");
        } else if (lower === "sudo hire" || lower === "hire") {
          copyTextSafe(EMAIL);
          termPrint([
            "[sudo] access granted for recruiter/client.",
            `✓ Email copied to clipboard: ${EMAIL}`,
            `✓ 21-Style Works : ${WORKS_URL}`,
            `✓ Fiverr Escrow  : ${FIVERR_URL}`,
            `✓ LinkedIn       : ${LINKEDIN_URL}`,
            `✓ GitHub         : ${GITHUB_URL}`,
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
      termBackdrop.addEventListener("click", (e) => { if (e.target === termBackdrop) setTermOpen(false); });
      termBackdrop.querySelectorAll("[data-tcmd]").forEach((btn) => btn.addEventListener("click", () => runCliCommand(btn.getAttribute("data-tcmd"))));
      termForm.addEventListener("submit", (e) => { e.preventDefault(); const val = termInput.value; termInput.value = ""; runCliCommand(val); });
      termInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" && cmdHistory.length) {
          e.preventDefault(); histIdx = Math.min(cmdHistory.length - 1, histIdx + 1); termInput.value = cmdHistory[histIdx];
        } else if (e.key === "ArrowDown") {
          e.preventDefault(); histIdx = Math.max(-1, histIdx - 1); termInput.value = histIdx === -1 ? "" : cmdHistory[histIdx];
        }
      });

      // Cross-Site Global Command Palette (OG + All 21 /works/ Styles + 4 UI/UX Systems + 15 Games)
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
        { label: "✦ Open 21-Style Works Showcase (/works/)", tag: "21× WORKS", isWorks: true, keys: "works 21 styles showcase webgl uiux gallery", run: () => openWorksStyle("") },
        { label: "🎲 Launch Random Style in /works/ (21 Engines)", tag: "21× WORKS", isWorks: true, keys: "random shuffle style works surprise webgl", run: () => { const pick = WORKS_STYLES[Math.floor(Math.random() * WORKS_STYLES.length)]; openWorksStyle(pick[2]); } },
        { label: "🏛️ Enter 3D Cyber-Sanctuary (9 Monoliths, Radar & eBPF Dome)", tag: "3D WORLD", keys: "3d world sanctuary walkable three monoliths kvm radar shards trophy ebpf", run: () => { window.location.href = "world.html"; } },
        { label: "🖥️ Boot MONARCH OS (Web Desktop + eBPF Guard + GitHub Pulse)", tag: "OS", keys: "desktop os hyprland github pulse ebpf seccomp", run: () => { window.location.href = "os.html"; } },
        { label: "⚙️ Open OS & Systems Lab (7 Modules: VT-x/EPT, eBPF, x86, MMU)", tag: "LAB", keys: "systems os cpu memory assembly kernel crackme vtx ept vmcs kvm hypervisor ebpf seccomp syscall", run: () => { window.location.href = "systems-lab.html"; } },
        { label: "🧠 Open AI & ML Mini-Lab v2 (Transformer + Digit Net)", tag: "LAB", keys: "ai ml neural transformer digit astar kmeans", run: () => { window.location.href = "ai-lab.html"; } },
        { label: "🌐 Open Computer Networks & Security Lab (TCP, TLS, DDoS)", tag: "NET LAB", keys: "network tcp tls security ddos firewall", run: () => { window.location.href = "net-lab.html"; } },
        { label: "🐍 Launch MONARCH IDE (Real Python WASM Runner)", tag: "PYTHON", keys: "python ide pyodide wasm code editor", run: () => { window.location.href = "ide.html"; } },
        { label: "✨ Open GPU / GLSL Shader & Raymarching Studio", tag: "WEBGL", keys: "shader glsl webgl raymarching gpu", run: () => { window.location.href = "shader-lab.html"; } },
        { label: "🎯 Open Recruiter Job Description Matcher", tag: "RECRUITER", keys: "jd match recruiter job pitch", run: () => { setCmdOpen(false); setJdOpen(true); } },
        { label: "🎮 Open Crimson Arcade Hub (15 Playable Games)", tag: "ARCADE", keys: "games arcade hub scores", run: () => { window.location.href = "games.html"; } },
        { label: "🎲 Launch Random Crimson Arcade Game", tag: "PLAY", keys: "random surprise game play", run: () => { const pick = ALL_GAMES_LIST[Math.floor(Math.random() * ALL_GAMES_LIST.length)]; window.location.href = pick[1]; } },
        { label: "💼 Open Client Studio (Quote Estimator & Bot Simulator)", tag: "STUDIO", keys: "studio quote estimator discord bot", run: () => { window.location.href = "studio.html"; } },
        { label: "📄 Download Avinaba Maity ATS Resume (PDF)", tag: "CV", keys: "cv resume pdf hire", run: () => { const a = document.createElement("a"); a.href = CV_URL; a.download = ""; a.click(); } },
        { label: "📅 Book Discovery Call (.ics Calendar Invite)", tag: "ACTION", keys: "book call meeting ics schedule", run: () => { downloadDiscoveryCallICS(); } },
        { label: "📋 Copy Email (avinaba.maity0@gmail.com)", tag: "ACTION", keys: "copy email contact", run: () => { copyTextSafe(EMAIL); showVoiceToast("Email copied ✓"); } },
        { label: "💻 Open Interactive Linux Terminal (Alt+T)", tag: "CLI", keys: "terminal cli shell neofetch", run: () => { setCmdOpen(false); setTermOpen(true); } },
        { label: "🎨 UI/UX System 01: Aurelia Swiss Fintech (/works/)", tag: "UI/UX", isWorks: true, keys: "ui ux figma aurelia fintech design system works", run: () => window.open(`${WORKS_URL}#ui-aurelia`, "_blank", "noopener,noreferrer") },
        { label: "🎨 UI/UX System 02: Kuro Editorial Commerce (/works/)", tag: "UI/UX", isWorks: true, keys: "ui ux figma kuro luxury editorial works", run: () => window.open(`${WORKS_URL}#ui-kuro`, "_blank", "noopener,noreferrer") },
        { label: "🎨 UI/UX System 03: Solstice Spatial Audio (/works/)", tag: "UI/UX", isWorks: true, keys: "ui ux figma solstice spatial audio glass works", run: () => window.open(`${WORKS_URL}#ui-solstice`, "_blank", "noopener,noreferrer") },
        { label: "🎨 UI/UX System 04: Linearis Dark SaaS (/works/)", tag: "UI/UX", isWorks: true, keys: "ui ux figma linearis saas monochrome works", run: () => window.open(`${WORKS_URL}#ui-linearis`, "_blank", "noopener,noreferrer") },
        { label: "🛡️ GitHub Repo: tiny-kvm-vmm (16/64-Bit Linux /dev/kvm Hypervisor)", tag: "GITHUB", keys: "github repo kvm hypervisor vmm vt-x virtualization 64bit long mode paging c", run: () => { window.open("https://github.com/devil-monarch/tiny-kvm-vmm", "_blank", "noopener"); } },
        { label: "🔧 GitHub Repo: tiny-x86-bootloader (NASM / QEMU)", tag: "GITHUB", keys: "github repo bootloader asm nasm", run: () => { window.open("https://github.com/devil-monarch/tiny-x86-bootloader", "_blank", "noopener"); } },
        { label: "🔧 GitHub Repo: my-malloc-c (Custom C Heap Allocator)", tag: "GITHUB", keys: "github repo malloc c heap", run: () => { window.open("https://github.com/devil-monarch/my-malloc-c", "_blank", "noopener"); } },
        { label: "🏠 Portfolio Home", tag: "PAGE", keys: "home index portfolio", run: () => { window.location.href = "index.html"; } },
        ...WORKS_STYLES.map(([num, name, id, desc]) => ({
          label: `✦ Style ${num}: ${name} — ${desc}`,
          tag: "WORKS STYLE",
          isWorks: true,
          keys: `works style ${num} ${name.toLowerCase()} ${id} ${desc.toLowerCase()} 21 webgl`,
          run: () => openWorksStyle(id)
        })),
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
          : all.slice(0, 18);
        cmdSelIdx = Math.min(cmdSelIdx, Math.max(0, cmdFiltered.length - 1));

        cmdList.innerHTML = "";
        if (!cmdFiltered.length) {
          cmdList.innerHTML = `<div style="padding:18px;text-align:center;color:#71717a;font-family:'JetBrains Mono',monospace;font-size:0.76rem;">No matching commands, styles, or games.</div>`;
          return;
        }
        cmdFiltered.forEach((it, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "am-cmd-item" + (idx === cmdSelIdx ? " selected" : "");
          btn.innerHTML = `<span style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.label}</span><span class="am-cmd-tag ${it.isWorks ? "works-tag" : ""}">${it.tag}</span>`;
          btn.addEventListener("click", () => { setCmdOpen(false); it.run(); });
          cmdList.appendChild(btn);
        });
        const selEl = cmdList.querySelector(".am-cmd-item.selected");
        if (selEl) selEl.scrollIntoView({ block: "nearest" });
      }

      function setCmdOpen(open) {
        cmdBackdrop.classList.toggle("open", open);
        if (open) {
          setOpen(false);
          setJdOpen(false);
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
          e.preventDefault(); cmdSelIdx = (cmdSelIdx + 1) % Math.max(1, cmdFiltered.length); renderCmdItems(cmdInput.value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault(); cmdSelIdx = (cmdSelIdx - 1 + Math.max(1, cmdFiltered.length)) % Math.max(1, cmdFiltered.length); renderCmdItems(cmdInput.value);
        } else if (e.key === "Enter" && cmdFiltered[cmdSelIdx]) {
          e.preventDefault(); const chosen = cmdFiltered[cmdSelIdx]; setCmdOpen(false); chosen.run();
        }
      });

      window.addEventListener("keydown", (e) => {
        const key = (e.key || "").toLowerCase();
        if ((e.ctrlKey || e.metaKey) && key === "k") {
          e.preventDefault(); setCmdOpen(!cmdBackdrop.classList.contains("open"));
        } else if (e.altKey && key === "t") {
          e.preventDefault(); setTermOpen(!termBackdrop.classList.contains("open"));
        } else if (key === "escape") {
          if (cmdBackdrop.classList.contains("open")) setCmdOpen(false);
          else if (jdBackdrop.classList.contains("open")) setJdOpen(false);
          else if (termBackdrop.classList.contains("open")) setTermOpen(false);
          else if (panel.classList.contains("open")) setOpen(false);
        }
      });
      document.addEventListener("click", (e) => {
        if (panel.classList.contains("open") && e.target instanceof Node && !root.contains(e.target)) setOpen(false);
      });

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
