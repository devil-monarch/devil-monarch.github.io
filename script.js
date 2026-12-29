(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = window.matchMedia("(pointer: fine)").matches;

  /* =========================================================================
     0. INJECT SCOPED UPGRADE STYLES (ZERO HTML EDITS NEEDED)
     ========================================================================= */
  function injectUpgradeStyles() {
    if (document.getElementById("monarch-script-upgrades")) return;
    const s = document.createElement("style");
    s.id = "monarch-script-upgrades";
    s.textContent = `
      /* Auto-hide floating dock while sitting on top of Hero */
      .floating-dock.dock-ready {
        transition: opacity 0.32s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .floating-dock.dock-hidden {
        opacity: 0 !important;
        pointer-events: none !important;
        transform: translateX(-50%) translateY(24px) !important;
      }

      /* Labeled Hero 01-04 Scene Switcher Buttons */
      .scene-switcher .switch-btn {
        display: inline-flex; align-items: center; gap: 6px;
        width: auto !important; padding: 7px 12px !important; border-radius: 999px !important;
      }
      .switch-btn-tag {
        font-family: "JetBrains Mono", monospace; font-size: 0.6rem;
        letter-spacing: 0.08em; opacity: 0.72; text-transform: uppercase;
      }
      .switch-btn.active .switch-btn-tag { opacity: 1; }

      /* Crisp SVG Icons inside #labs Bento Cards */
      .lab-svg-badge {
        width: 34px; height: 34px; border-radius: 10px;
        display: inline-flex; align-items: center; justify-content: center;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #f4f4f6; transition: transform 0.25s ease, border-color 0.25s ease, color 0.25s ease;
      }
      .lab-bento-card:hover .lab-svg-badge {
        transform: scale(1.08) rotate(-4deg);
        border-color: rgba(239, 68, 68, 0.6);
        color: #fca5a5;
      }
      .lab-micro-bar {
        display: flex; align-items: flex-end; gap: 3px; height: 14px; opacity: 0.45;
        transition: opacity 0.22s ease;
      }
      .lab-bento-card:hover .lab-micro-bar { opacity: 1; }
      .lab-micro-bar span {
        width: 3px; border-radius: 99px; background: #ef4444;
        height: 4px; transition: height 0.25s ease;
      }
      .lab-bento-card:hover .lab-micro-bar span:nth-child(1) { height: 11px; animation: mbPulse 0.8s ease-in-out infinite alternate; }
      .lab-bento-card:hover .lab-micro-bar span:nth-child(2) { height: 14px; animation: mbPulse 0.65s ease-in-out 0.15s infinite alternate; }
      .lab-bento-card:hover .lab-micro-bar span:nth-child(3) { height: 8px;  animation: mbPulse 0.9s ease-in-out 0.3s infinite alternate; }
      .lab-bento-card:hover .lab-micro-bar span:nth-child(4) { height: 13px; animation: mbPulse 0.72s ease-in-out 0.2s infinite alternate; }
      @keyframes mbPulse { from { transform: scaleY(0.45); } to { transform: scaleY(1); } }

      /* Wide 21-Style Showcase Bento Card */
      .lab-works-wide {
        grid-column: 1 / -1;
        background: linear-gradient(135deg, rgba(14, 18, 36, 0.94), rgba(34, 13, 44, 0.9) 55%, rgba(11, 12, 18, 0.95)) !important;
        border-color: rgba(103, 232, 249, 0.35) !important;
      }
      .lab-works-wide:hover {
        border-color: rgba(232, 121, 249, 0.75) !important;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), 0 0 36px rgba(103, 232, 249, 0.16) !important;
      }
      .works-wide-grid {
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;
      }
      .works-chips {
        display: flex; flex-wrap: wrap; gap: 7px; margin-top: 0.75rem;
      }
      .works-chip {
        padding: 5px 11px; border-radius: 999px; text-decoration: none;
        background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(103, 232, 249, 0.32);
        color: #e0f2fe; font-family: "JetBrains Mono", monospace; font-size: 0.66rem; font-weight: 600;
        transition: all 0.16s ease;
      }
      .works-chip:hover {
        background: #67e8f9; color: #05070e; border-color: #67e8f9; transform: translateY(-1px);
      }

      /* Live GitHub Open-Source Proof Strip */
      .gh-proof-strip {
        margin-top: 1.25rem; padding: 1.15rem 1.35rem; border-radius: 20px;
        background: rgba(11, 12, 18, 0.88); border: 1px solid rgba(255, 255, 255, 0.1);
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;
      }
      .gh-proof-metrics {
        display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem;
        font-family: "JetBrains Mono", monospace; font-size: 0.72rem; color: #cbd5e1;
      }
      .gh-proof-dot {
        display: inline-block; width: 8px; height: 8px; border-radius: 50%;
        background: #10b981; box-shadow: 0 0 10px #10b981; margin-right: 6px;
      }
      .gh-proof-actions { display: flex; flex-wrap: wrap; gap: 8px; }
      .gh-proof-btn {
        padding: 7px 14px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.06); color: #f8fafc; cursor: pointer; text-decoration: none;
        font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700;
        transition: all 0.16s ease;
      }
      .gh-proof-btn:hover { border-color: #ef4444; background: rgba(239, 68, 68, 0.18); color: #fff; }
      .gh-proof-btn.primary { background: #f8fafc; color: #050507; border-color: #f8fafc; }
      .gh-proof-btn.primary:hover { background: #ef4444; color: #fff; border-color: #ef4444; }

      /* Smart Contact Feature Add-On Chips */
      .addon-group { margin-top: 0.85rem; }
      .addon-head {
        display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 0.45rem;
      }
      .addon-insert-btn {
        background: none; border: none; color: #fca5a5; cursor: pointer;
        font-family: "JetBrains Mono", monospace; font-size: 0.64rem; font-weight: 700;
        letter-spacing: 0.04em; padding: 2px 4px;
      }
      .addon-insert-btn:hover { color: #fff; text-decoration: underline; }
      .addon-pills { display: flex; flex-wrap: wrap; gap: 6px; }
      .addon-chip {
        padding: 5px 10px; border-radius: 999px; cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.03);
        color: #cbd5e1; font-family: "JetBrains Mono", monospace; font-size: 0.65rem;
        transition: all 0.16s ease;
      }
      .addon-chip:hover { border-color: rgba(239, 68, 68, 0.55); color: #fff; }
      .addon-chip.selected {
        background: rgba(239, 68, 68, 0.2); border-color: #ef4444; color: #fecaca; font-weight: 700;
      }

      /* In-Page Interactive Resume Modal */
      #cvPreviewModal {
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(5, 5, 7, 0.84); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
        display: flex; align-items: center; justify-content: center; padding: 24px 16px;
        opacity: 0; pointer-events: none; transition: opacity 0.22s ease;
      }
      #cvPreviewModal.open { opacity: 1; pointer-events: auto; }
      .cv-modal-box {
        width: min(920px, 100%); height: min(86vh, 840px); border-radius: 20px; overflow: hidden;
        background: #0b0c12; border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 36px 90px rgba(0, 0, 0, 0.82);
        display: flex; flex-direction: column;
      }
      .cv-modal-bar {
        padding: 12px 18px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        display: flex; justify-content: space-between; align-items: center; gap: 10px;
        font-family: "JetBrains Mono", monospace; font-size: 0.72rem;
      }
      .cv-modal-frame { flex: 1; width: 100%; border: none; background: #14151f; }

      @media (max-width: 680px) {
        .switch-btn-tag { display: none; }
      }
    `;
    document.head.appendChild(s);
  }
  injectUpgradeStyles();

  /* =========================================================================
     1. MOBILE NAVIGATION TOGGLE (GLOBALLY SAFE FOR INLINE ONCLICK)
     ========================================================================= */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  window.closeMobileMenu = function closeMobileMenu() {
    if (mobileMenu && menuToggle) {
      mobileMenu.classList.remove("open");
      menuToggle.textContent = "☰";
    }
  };

  /* =========================================================================
     2. CUSTOM MAGNETIC CURSOR + MAGNETIC BUTTONS (DESKTOP)
     ========================================================================= */
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");

  if (cursorDot && cursorRing && FINE_POINTER && !REDUCED_MOTION) {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.left = `${mx}px`;
      cursorDot.style.top = `${my}px`;
    }, { passive: true });

    function loopCursor() {
      if (!document.hidden) {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        cursorRing.style.left = `${rx}px`;
        cursorRing.style.top = `${ry}px`;
      }
      requestAnimationFrame(loopCursor);
    }
    requestAnimationFrame(loopCursor);

    // Event delegation so dynamically injected buttons/links also trigger ring hover
    document.addEventListener("mouseover", (e) => {
      if (e.target && e.target.closest && e.target.closest("a, button, .stage-item, .lab-bento-card")) {
        cursorRing.classList.add("hovering");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target && e.target.closest && e.target.closest("a, button, .stage-item, .lab-bento-card")) {
        cursorRing.classList.remove("hovering");
      }
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.18;
        const dy = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0px, 0px)";
      });
    });
  }

  /* =========================================================================
     3. INTERACTIVE 01-04 LIVE SCENE SWITCHER (LABELED + EMBER SYNC)
     ========================================================================= */
  const emberState = { rgb: "226, 232, 240", speed: 1.0, drift: 0.18 };

  const scenes = [
    {
      short: "KERNEL",
      kicker: "01 // KERNEL SYSTEMS, AI/ML & INTERACTIVE 3D WEB",
      title: "MONARCH",
      desc: "Engineering 64-bit Linux KVM hypervisors, eBPF security filters, 24/7 Python Discord bots, web scrapers, 15 browser games, and interactive 3D web experiences.",
      img: "images/hero-scene.png",
      tint: "radial-gradient(circle at 50% 35%, rgba(220, 38, 38, 0.18), transparent 65%)",
      emberRgb: "248, 113, 113",
      speed: 1.05
    },
    {
      short: "3D WEB",
      kicker: "02 // THREE.JS SANCTUARY • 21 LIVE WEBGL STYLES",
      title: "SPATIAL",
      desc: "Walkable 3D Cyber-Sanctuary with 9 monoliths, a 21-style WebGL showcase (/works/), 60 FPS GLSL shaders, and a bootable Hyprland-inspired web OS.",
      img: "images/discord-studio.png",
      tint: "radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.20), transparent 65%)",
      emberRgb: "103, 232, 249",
      speed: 1.35
    },
    {
      short: "AI LABS",
      kicker: "03 // NEURAL NETS • TRANSFORMERS • PYODIDE WASM",
      title: "SIMULATE",
      desc: "Zero-backend browser labs running live backpropagation, Transformer Self-Attention heatmaps, real CPython 3.12 via WebAssembly, and TCP/TLS simulations.",
      img: "images/scraping-studio.png",
      tint: "radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.18), transparent 65%)",
      emberRgb: "110, 231, 183",
      speed: 0.9
    },
    {
      short: "STUDIO",
      kicker: "04 // BOTS • PLAYWRIGHT SCRAPERS • FIGMA UI/UX",
      title: "SHIP",
      desc: "Conversion-focused Figma prototypes, 24/7 cloud-hosted Discord.py bots, and deduplicated Playwright scraping pipelines delivered with clean documentation.",
      img: "images/uiux-studio.png",
      tint: "radial-gradient(circle at 50% 35%, rgba(232, 121, 249, 0.18), transparent 65%)",
      emberRgb: "232, 121, 249",
      speed: 1.15
    }
  ];

  const switchBtns = document.querySelectorAll(".switch-btn");
  const sceneKicker = document.getElementById("sceneKicker");
  const sceneGiantTitle = document.getElementById("sceneGiantTitle");
  const sceneDesc = document.getElementById("sceneDesc");
  const sceneTint = document.getElementById("sceneTint");
  const sceneBgImg = document.getElementById("sceneBgImg");

  if (switchBtns.length && sceneGiantTitle && sceneBgImg) {
    switchBtns.forEach((btn, idx) => {
      const sc = scenes[idx];
      if (sc && !btn.querySelector(".switch-btn-tag")) {
        const num = String(idx + 1).padStart(2, "0");
        btn.innerHTML = `<span>${num}</span><span class="switch-btn-tag">${sc.short}</span>`;
      }

      btn.addEventListener("click", () => {
        const s = scenes[parseInt(btn.dataset.scene, 10)];
        if (!s) return;

        switchBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        emberState.rgb = s.emberRgb;
        emberState.speed = s.speed;

        sceneGiantTitle.style.opacity = "0";
        sceneGiantTitle.style.transform = "translateY(14px)";
        sceneBgImg.style.opacity = "0.2";

        setTimeout(() => {
          if (sceneKicker) sceneKicker.textContent = s.kicker;
          sceneGiantTitle.textContent = s.title;
          if (sceneDesc) sceneDesc.textContent = s.desc;
          if (sceneTint) sceneTint.style.background = s.tint;
          sceneBgImg.src = s.img;
          sceneGiantTitle.style.opacity = "1";
          sceneGiantTitle.style.transform = "translateY(0)";
          sceneBgImg.style.opacity = "1";
        }, 180);
      });
    });
  }

  /* =========================================================================
     4. 3D MOUSE PARALLAX ON HERO & TILT CARDS
     ========================================================================= */
  if (FINE_POINTER && !REDUCED_MOTION) {
    const sceneBgWrap = document.getElementById("sceneBgWrap");
    const sceneTitleLayer = document.getElementById("sceneTitleLayer");
    if (sceneBgWrap && sceneTitleLayer) {
      window.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        sceneBgWrap.style.transform = `translate3d(${x * -16}px, ${y * -10}px, 0) scale(1.04)`;
        sceneTitleLayer.style.transform = `translate(calc(-50% + ${x * 16}px), calc(-50% + ${y * 10}px))`;
      }, { passive: true });
    }

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(950px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  /* =========================================================================
     5. INTERACTIVE SPLIT-SCREEN SHOWCASE
     ========================================================================= */
  const stageItems = document.querySelectorAll(".stage-item");
  const stageImg = document.getElementById("stageImg");
  const stageTag = document.getElementById("stageTag");
  const stageTitle = document.getElementById("stageTitle");
  const stagePrice = document.getElementById("stagePrice");

  if (stageItems.length && stageImg) {
    stageImg.loading = "lazy";
    stageItems.forEach((item) => {
      const activate = () => {
        stageItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
        stageImg.style.opacity = "0.2";
        setTimeout(() => {
          stageImg.src = item.dataset.img;
          if (stageTag) stageTag.textContent = item.dataset.tag;
          if (stageTitle) stageTitle.textContent = item.dataset.title;
          if (stagePrice) stagePrice.textContent = item.dataset.price;
          stageImg.style.opacity = "1";
        }, 140);
      };
      item.addEventListener("mouseenter", activate);
      item.addEventListener("focus", activate);
    });
  }

  /* =========================================================================
     6. MOUSE SPOTLIGHT ON CARDS (DELEGATED FOR DYNAMIC CARDS TOO)
     ========================================================================= */
  if (FINE_POINTER) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target && e.target.closest && e.target.closest(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* =========================================================================
     7. AMBIENT FLOATING EMBERS CANVAS (TAB-VISIBILITY & REDUCED-MOTION SAFE)
     ========================================================================= */
  const canvas = document.getElementById("particle-canvas");
  if (canvas && !REDUCED_MOTION) {
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = window.innerWidth < 768 ? 16 : 34;
    const embers = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.55 + 0.55,
      vy: -(Math.random() * 0.36 + 0.12),
      vx: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.36 + 0.12
    }));

    function drawEmbers() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        embers.forEach((p) => {
          p.x += p.vx * emberState.speed;
          p.y += p.vy * emberState.speed;
          if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${emberState.rgb}, ${p.a})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(drawEmbers);
    }
    requestAnimationFrame(drawEmbers);
  }

  /* =========================================================================
     8. LENIS SMOOTH SCROLL + SMOOTH #ANCHOR JUMPS
     ========================================================================= */
  const hasLenis = typeof Lenis !== "undefined" && !REDUCED_MOTION;
  const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  let lenisInstance = null;

  if (hasLenis) {
    lenisInstance = new Lenis({ duration: 0.85, wheelMultiplier: 1.15, smoothWheel: true });
    if (hasGSAP) {
      lenisInstance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenisInstance.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenisInstance.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenisInstance.scrollTo(target, { offset: -64 });
        }
      });
    });
  }

  /* =========================================================================
     9. SCROLL PROGRESS BAR + AUTO-HIDING FLOATING DOCK + #LABS TRACKING
     ========================================================================= */
  const progressBar = document.getElementById("scrollProgress");
  const floatingDock = document.querySelector(".floating-dock");
  const dockLinks = document.querySelectorAll(".dock-link");
  const hasHero = Boolean(document.querySelector(".scene-hero"));

  if (floatingDock && hasHero) {
    floatingDock.classList.add("dock-ready");
  }

  function onScrollUpdate() {
    const top = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) progressBar.style.width = `${(top / docH) * 100}%`;

    if (floatingDock && hasHero) {
      floatingDock.classList.toggle("dock-hidden", top < Math.min(280, window.innerHeight * 0.35));
    }

    if (dockLinks.length) {
      let active = "top";
      ["showcase", "labs", "contact"].forEach((id) => {
        const sec = document.getElementById(id);
        if (sec && top >= sec.offsetTop - 280) active = id;
      });
      dockLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === active));
    }
  }
  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* =========================================================================
     10. FAQ ACCORDION (SUBPAGES)
     ========================================================================= */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const answer = item.querySelector(".faq-a");
    if (!btn || !answer) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        const oa = other.querySelector(".faq-a");
        if (oa) oa.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* =========================================================================
     11. COPY EMAIL & TOAST (RESILIENT FALLBACK)
     ========================================================================= */
  let toastTimer = null;
  window.showToast = function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  window.copyEmail = function copyEmail() {
    const email = "avinaba.maity0@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => window.showToast("Email copied to clipboard!")).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  };

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
      window.showToast("Email copied to clipboard!");
    } catch (_e) {}
  }

  /* =========================================================================
     12. SMART INTERACTIVE CONTACT STUDIO (ADD-ON CHIPS + HONEYPOT + LIVE CLOCK)
     ========================================================================= */
  const liveClock = document.getElementById("liveClock");
  if (liveClock) {
    const updateClock = () => {
      try {
        const now = new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true
        });
        liveClock.textContent = `KOLKATA • ${now.toUpperCase()} IST`;
      } catch (_e) {}
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  const SERVICE_ADDONS = {
    "Discord Bot":  ["Slash Commands", "Music / SoundCloud", "Tickets & Mod Logs", "24/7 Render Deploy"],
    "Web Scraping": ["Playwright JS Render", "Clean Excel / CSV", "Scheduled Pipeline", "Multi-Page Pagination"],
    "UI/UX Design": ["Dark & Light Themes", "Clickable Figma Flow", "Design System Tokens", "Responsive Mobile"],
    "Custom Build": ["Three.js / WebGL", "Python / FastAPI", "Interactive Dashboard", "CI/CD Deployment"]
  };

  const estimateCard = document.getElementById("estimateCard");
  const estService = document.getElementById("estService");
  const estTime = document.getElementById("estTime");
  const estBudget = document.getElementById("estBudget");
  const inputService = document.getElementById("inputService");
  const inputBudget = document.getElementById("inputBudget");
  const form = document.getElementById("contactForm");
  const servicePillsWrap = document.getElementById("servicePills");
  const messageBox = document.getElementById("message");

  let activeService = (inputService && inputService.value) || "Discord Bot";
  let baseTime = "2–4 Days";
  let selectedAddons = new Set();
  let inputFeatures = null;

  function pulseEstimate() {
    if (!estimateCard) return;
    estimateCard.classList.remove("pulse-update");
    void estimateCard.offsetWidth;
    estimateCard.classList.add("pulse-update");
    setTimeout(() => estimateCard.classList.remove("pulse-update"), 450);
  }

  function renderAddonChips() {
    if (!servicePillsWrap || !form) return;
    let group = document.getElementById("dynamicAddonGroup");
    if (!group) {
      group = document.createElement("div");
      group.id = "dynamicAddonGroup";
      group.className = "form-group addon-group";
      group.innerHTML = `
        <div class="addon-head">
          <label style="margin:0;">Optional Scope Features</label>
          <button type="button" class="addon-insert-btn" id="addonInsertBtn">✨ Auto-fill brief</button>
        </div>
        <div class="addon-pills" id="addonPillsList"></div>
      `;
      servicePillsWrap.closest(".form-group").insertAdjacentElement("afterend", group);

      inputFeatures = document.createElement("input");
      inputFeatures.type = "hidden";
      inputFeatures.name = "selected_features";
      form.appendChild(inputFeatures);

      group.querySelector("#addonInsertBtn").addEventListener("click", () => {
        if (!messageBox) return;
        const feats = Array.from(selectedAddons);
        const featText = feats.length ? ` including: ${feats.join(", ")}` : "";
        messageBox.value = `Hi Avinaba, I'd like to build a ${activeService}${featText}. My target budget is ${(inputBudget && inputBudget.value) || "$30 – $60"}. Here are the details: `;
        messageBox.focus();
        window.showToast("Brief template inserted!");
      });
    }

    const list = group.querySelector("#addonPillsList");
    const opts = SERVICE_ADDONS[activeService] || SERVICE_ADDONS["Custom Build"];
    list.innerHTML = "";
    opts.forEach((feat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "addon-chip" + (selectedAddons.has(feat) ? " selected" : "");
      btn.textContent = (selectedAddons.has(feat) ? "✓ " : "+ ") + feat;
      btn.addEventListener("click", () => {
        if (selectedAddons.has(feat)) selectedAddons.delete(feat);
        else selectedAddons.add(feat);
        if (inputFeatures) inputFeatures.value = Array.from(selectedAddons).join(", ");
        // Dynamically adjust estimated timeline if 3+ add-ons selected
        if (estTime) estTime.textContent = selectedAddons.size >= 3 ? "4–7 Days" : baseTime;
        renderAddonChips();
        pulseEstimate();
      });
      list.appendChild(btn);
    });
  }

  document.querySelectorAll("#servicePills .choice-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#servicePills .choice-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeService = pill.dataset.val;
      baseTime = pill.dataset.time || "2–4 Days";
      selectedAddons.clear();
      if (inputFeatures) inputFeatures.value = "";
      if (estService) estService.textContent = activeService;
      if (estTime) estTime.textContent = baseTime;
      if (inputService) inputService.value = activeService;
      renderAddonChips();
      pulseEstimate();
    });
  });

  document.querySelectorAll("#budgetPills .choice-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#budgetPills .choice-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      if (estBudget) estBudget.textContent = pill.dataset.val;
      if (inputBudget) inputBudget.value = pill.dataset.val;
      pulseEstimate();
    });
  });

  renderAddonChips();

  // Web3Forms Submission + Hidden Honeypot Spam Protection
  const contactSuccess = document.getElementById("contactSuccess");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form) {
    // Inject Web3Forms invisible botcheck honeypot
    if (!form.querySelector('input[name="botcheck"]')) {
      const honey = document.createElement("input");
      honey.type = "checkbox";
      honey.name = "botcheck";
      honey.style.display = "none";
      honey.tabIndex = -1;
      form.appendChild(honey);
    }

    const submitBtn = document.getElementById("submitBtn");
    const formStatus = document.getElementById("formStatus");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
      if (formStatus) formStatus.textContent = "";

      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) });
        const data = await res.json();
        if (data.success) {
          form.reset();
          selectedAddons.clear();
          renderAddonChips();
          if (contactSuccess) { form.hidden = true; contactSuccess.hidden = false; }
          window.showToast("Inquiry sent successfully!");
        } else if (formStatus) {
          formStatus.textContent = "Something went wrong. Please email avinaba.maity0@gmail.com.";
        }
      } catch {
        if (formStatus) formStatus.textContent = "Network error. Please email avinaba.maity0@gmail.com.";
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send Inquiry →"; }
      }
    });

    if (resetFormBtn && contactSuccess) {
      resetFormBtn.addEventListener("click", () => {
        contactSuccess.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* =========================================================================
     13. #LABS VISUAL UPGRADE: SVG ICONS, 21-STYLE CARD, GITHUB PROOF & CV MODAL
     ========================================================================= */
  const labsGrid = document.querySelector("#labs .labs-bento-grid");
  if (labsGrid) {
    const SVG_ICONS = {
      "os.html":          `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M7 9l3 2.5L7 14M13 14h4"/></svg>`,
      "world.html":       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M12 22V12M21 7l-9 5-9-5"/></svg>`,
      "ide.html":         `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
      "ai-lab.html":      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M8 7.5L10.3 10.3M16 7.5L13.7 10.3M8 16.5L10.3 13.7M16 16.5L13.7 13.7"/></svg>`,
      "systems-lab.html": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
      "net-lab.html":     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
      "shader-lab.html":  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z"/></svg>`,
      "studio.html":      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>`,
      "kvm":              `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l8 4v6c0 5-3.4 9.2-8 10-4.6-.8-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`
    };

    // Replace raw emojis on existing cards with crisp SVG badges + hover micro-telemetry bars
    labsGrid.querySelectorAll(".lab-bento-card").forEach((card) => {
      const href = card.getAttribute("href") || "";
      const iconEl = card.querySelector(".lab-bento-icon");
      const svgKey = Object.keys(SVG_ICONS).find((k) => href.includes(k));
      if (iconEl && svgKey) {
        iconEl.className = "lab-svg-badge";
        iconEl.innerHTML = SVG_ICONS[svgKey];
      }
      const foot = card.querySelector(".lab-bento-foot");
      if (foot && !foot.querySelector(".lab-micro-bar")) {
        const bar = document.createElement("div");
        bar.className = "lab-micro-bar";
        bar.setAttribute("aria-hidden", "true");
        bar.innerHTML = "<span></span><span></span><span></span><span></span>";
        foot.insertBefore(bar, foot.lastElementChild);
      }
    });

    // Append Wide 21-Style WebGL Showcase Banner Card
    if (!labsGrid.querySelector(".lab-works-wide")) {
      const wide = document.createElement("div");
      wide.className = "lab-bento-card lab-works-wide spotlight";
      wide.innerHTML = `
        <div class="works-wide-grid">
          <div style="max-width:640px;">
            <div class="lab-bento-top" style="justify-content:flex-start;gap:10px;margin-bottom:6px;">
              <span class="lab-bento-tag" style="color:#67e8f9;border-color:rgba(103,232,249,0.45);">WEBGL &amp; UI/UX // 21 LIVE STYLES</span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#f5d0fe;">PWA • CTRL+K • X-RAY MIXER</span>
            </div>
            <h3>21-Style Interactive Works Showcase</h3>
            <p>Experience all projects across 21 switchable WebGL, GLSL shader, and editorial engines—jump directly into any signature aesthetic below:</p>
            <div class="works-chips">
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=particle-disintegrate" target="_blank" rel="noopener noreferrer">3D Face Particles ↗</a>
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=dot-matrix-reveal" target="_blank" rel="noopener noreferrer">Dot Matrix ↗</a>
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=hyperspace-tunnel" target="_blank" rel="noopener noreferrer">Hyperspace Tunnel ↗</a>
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=book-flip" target="_blank" rel="noopener noreferrer">Book Flip ↗</a>
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=warped-grid" target="_blank" rel="noopener noreferrer">Warped Grid ↗</a>
              <a class="works-chip" href="https://devil-monarch.github.io/works/#style=walkthrough-zoom" target="_blank" rel="noopener noreferrer">Walkthrough Zoom ↗</a>
            </div>
          </div>
          <a href="https://devil-monarch.github.io/works/" target="_blank" rel="noopener noreferrer" class="btn btn-primary magnetic" style="white-space:nowrap;">Launch All 21 Styles →</a>
        </div>
      `;
      labsGrid.appendChild(wide);
    }

    // Insert Live GitHub Systems Proof Strip + In-Page Resume Preview Modal
    if (!document.getElementById("ghProofStrip")) {
      const strip = document.createElement("div");
      strip.id = "ghProofStrip";
      strip.className = "gh-proof-strip spotlight";
      strip.innerHTML = `
        <div class="gh-proof-metrics" id="ghProofMetrics">
          <span><span class="gh-proof-dot"></span><strong>@devil-monarch</strong> · Syncing live GitHub telemetry…</span>
        </div>
        <div class="gh-proof-actions">
          <button type="button" class="gh-proof-btn primary" id="openCvPreviewBtn">📄 Preview ATS CV</button>
          <a href="avinaba_maity_cv.pdf" download class="gh-proof-btn">Download PDF ↓</a>
          <a href="https://github.com/devil-monarch/tiny-kvm-vmm" target="_blank" rel="noopener noreferrer" class="gh-proof-btn">tiny-kvm-vmm CI ✓</a>
        </div>
      `;
      labsGrid.insertAdjacentElement("afterend", strip);

      // Build CV Modal
      const cvModal = document.createElement("div");
      cvModal.id = "cvPreviewModal";
      cvModal.setAttribute("aria-hidden", "true");
      cvModal.innerHTML = `
        <div class="cv-modal-box">
          <div class="cv-modal-bar">
            <span>AVINABA_MAITY_CV.PDF // ATS RESUME PREVIEW</span>
            <div style="display:flex;gap:8px;align-items:center;">
              <a href="avinaba_maity_cv.pdf" download class="gh-proof-btn primary">Download ↓</a>
              <button type="button" class="gh-proof-btn" id="closeCvModalBtn">Close ✕</button>
            </div>
          </div>
          <iframe class="cv-modal-frame" id="cvModalFrame" title="Avinaba Maity Resume Preview"></iframe>
        </div>
      `;
      document.body.appendChild(cvModal);

      const closeCv = () => { cvModal.classList.remove("open"); cvModal.setAttribute("aria-hidden", "true"); };
      strip.querySelector("#openCvPreviewBtn").addEventListener("click", () => {
        const iframe = document.getElementById("cvModalFrame");
        if (iframe && !iframe.src) iframe.src = "avinaba_maity_cv.pdf";
        cvModal.classList.add("open");
        cvModal.setAttribute("aria-hidden", "false");
      });
      cvModal.querySelector("#closeCvModalBtn").addEventListener("click", closeCv);
      cvModal.addEventListener("click", (e) => { if (e.target === cvModal) closeCv(); });
      window.addEventListener("keydown", (e) => { if (e.key === "Escape" && cvModal.classList.contains("open")) closeCv(); });

      // Fetch live @devil-monarch GitHub stats (30-min session cache)
      const metricsEl = document.getElementById("ghProofMetrics");
      const paintMetrics = (d) => {
        if (!metricsEl) return;
        metricsEl.innerHTML = `
          <span><span class="gh-proof-dot"></span><strong>@devil-monarch</strong></span>
          <span>REPOS: <strong style="color:#fff;">${d.repos}</strong></span>
          <span>STARS: <strong style="color:#fde047;">★ ${d.stars}</strong></span>
          <span>LAST PUSH: <strong style="color:#67e8f9;">${d.latestRepo}</strong> (${d.latestWhen})</span>
        `;
      };

      const ago = (iso) => {
        if (!iso) return "recent";
        const h = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 3600000));
        return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
      };

      (async () => {
        const KEY = "monarch_og_gh_v1";
        try {
          const c = JSON.parse(sessionStorage.getItem(KEY) || "null");
          if (c && Date.now() - c.ts < 1800000) { paintMetrics(c.data); return; }
        } catch (_e) {}

        try {
          const [uR, rR] = await Promise.all([
            fetch("https://api.github.com/users/devil-monarch"),
            fetch("https://api.github.com/users/devil-monarch/repos?sort=pushed&per_page=10")
          ]);
          if (!uR.ok || !rR.ok) throw new Error("gh");
          const user = await uR.json(), repos = await rR.json();
          const data = {
            repos: user.public_repos || 12,
            stars: Array.isArray(repos) ? repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0) : 0,
            latestRepo: (Array.isArray(repos) && repos[0]) ? repos[0].name : "tiny-kvm-vmm",
            latestWhen: (Array.isArray(repos) && repos[0]) ? ago(repos[0].pushed_at) : "recent"
          };
          try { sessionStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), data })); } catch (_e) {}
          paintMetrics(data);
        } catch (_err) {
          paintMetrics({ repos: "12+", stars: "★", latestRepo: "tiny-kvm-vmm", latestWhen: "active" });
        }
      })();
    }
  }
})();
