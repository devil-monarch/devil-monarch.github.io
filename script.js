// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

function closeMobileMenu() {
  if (mobileMenu && menuToggle) {
    mobileMenu.classList.remove("open");
    menuToggle.textContent = "☰";
  }
}

// 2. Custom Magnetic Cursor + Magnetic Buttons (Desktop)
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (cursorDot && cursorRing && window.matchMedia("(pointer: fine)").matches) {
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.left = `${mx}px`;
    cursorDot.style.top = `${my}px`;
  });

  function loopCursor() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
    requestAnimationFrame(loopCursor);
  }
  loopCursor();

  document.querySelectorAll("a, button, .stage-item").forEach((el) => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
  });

  // Subtle magnetic pull on buttons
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

// 3. Interactive 01-04 Live Scene Switcher (Swaps Real Studio Photos)
const scenes = [
  {
    kicker: "01 // PYTHON SYSTEMS & AUTOMATION",
    title: "MONARCH",
    desc: "Engineering 24/7 Python Discord bots, automated web scraping pipelines, and conversion-focused Figma prototypes.",
    img: "images/hero-scene.png",
    tint: "radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.12), transparent 65%)"
  },
  {
    kicker: "02 // DISCORD.PY • 24/7 RENDER CLOUD",
    title: "AUTOMATE",
    desc: "Slash commands, ticket systems, moderation logs, and external API integrations deployed with UptimeRobot keep-alive.",
    img: "images/discord-studio.png",
    tint: "radial-gradient(circle at 50% 35%, rgba(6, 182, 212, 0.16), transparent 65%)"
  },
  {
    kicker: "03 // PLAYWRIGHT • PANDAS • EXCEL",
    title: "EXTRACT",
    desc: "Turn dynamic JavaScript websites and directories into clean, deduplicated Excel, CSV, and JSON datasets.",
    img: "images/scraping-studio.png",
    tint: "radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.18), transparent 65%)"
  },
  {
    kicker: "04 // FIGMA • INTERACTIVE PROTOTYPES",
    title: "DESIGN",
    desc: "Dark-mode UI systems, wireframes, and clickable user flows engineered for conversion and developer handoff.",
    img: "images/uiux-studio.png",
    tint: "radial-gradient(circle at 50% 35%, rgba(148, 163, 184, 0.16), transparent 65%)"
  }
];

const switchBtns = document.querySelectorAll(".switch-btn");
const sceneKicker = document.getElementById("sceneKicker");
const sceneGiantTitle = document.getElementById("sceneGiantTitle");
const sceneDesc = document.getElementById("sceneDesc");
const sceneTint = document.getElementById("sceneTint");
const sceneBgImg = document.getElementById("sceneBgImg");

if (switchBtns.length && sceneGiantTitle && sceneBgImg) {
  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = scenes[parseInt(btn.dataset.scene, 10)];
      if (!s) return;

      switchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      sceneGiantTitle.style.opacity = "0";
      sceneGiantTitle.style.transform = "translateY(14px)";
      sceneBgImg.style.opacity = "0.2";

      setTimeout(() => {
        sceneKicker.textContent = s.kicker;
        sceneGiantTitle.textContent = s.title;
        sceneDesc.textContent = s.desc;
        sceneTint.style.background = s.tint;
        sceneBgImg.src = s.img;
        sceneGiantTitle.style.opacity = "1";
        sceneGiantTitle.style.transform = "translateY(0)";
        sceneBgImg.style.opacity = "1";
      }, 200);
    });
  });
}

// 4. 3D Mouse Parallax on Hero & Tilt Cards
if (window.matchMedia("(pointer: fine)").matches) {
  const sceneBgWrap = document.getElementById("sceneBgWrap");
  const sceneTitleLayer = document.getElementById("sceneTitleLayer");
  if (sceneBgWrap && sceneTitleLayer) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      sceneBgWrap.style.transform = `translate3d(${x * -16}px, ${y * -10}px, 0) scale(1.04)`;
      sceneTitleLayer.style.transform = `translate(calc(-50% + ${x * 16}px), calc(-50% + ${y * 10}px))`;
    });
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

// 5. Interactive Split-Screen Showcase
const stageItems = document.querySelectorAll(".stage-item");
const stageImg = document.getElementById("stageImg");
const stageTag = document.getElementById("stageTag");
const stageTitle = document.getElementById("stageTitle");
const stagePrice = document.getElementById("stagePrice");

if (stageItems.length && stageImg) {
  stageItems.forEach((item) => {
    const activate = () => {
      stageItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
      stageImg.style.opacity = "0.2";
      setTimeout(() => {
        stageImg.src = item.dataset.img;
        stageTag.textContent = item.dataset.tag;
        stageTitle.textContent = item.dataset.title;
        stagePrice.textContent = item.dataset.price;
        stageImg.style.opacity = "1";
      }, 150);
    };
    item.addEventListener("mouseenter", activate);
    item.addEventListener("focus", activate);
  });
}

// 6. Mouse Spotlight on Cards
document.querySelectorAll(".spotlight").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
  });
});

// 7. Ambient Floating Embers Canvas
const canvas = document.getElementById("particle-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener("resize", resize);

  const count = window.innerWidth < 768 ? 18 : 34;
  const embers = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    vy: -(Math.random() * 0.35 + 0.12),
    vx: (Math.random() - 0.5) * 0.18,
    a: Math.random() * 0.35 + 0.12
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    embers.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226, 232, 240, ${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// 8. Crisp, Effortless Lenis Smooth Scroll (No Pinned Scroll Traps)
const hasLenis = typeof Lenis !== "undefined";
const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

if (hasLenis) {
  const lenis = new Lenis({ duration: 0.85, wheelMultiplier: 1.15, smoothWheel: true });
  if (hasGSAP) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

// 9. Scroll Progress Bar & Floating Dock Active State
const progressBar = document.getElementById("scrollProgress");
const dockLinks = document.querySelectorAll(".dock-link");

window.addEventListener("scroll", () => {
  const top = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docH > 0) progressBar.style.width = `${(top / docH) * 100}%`;

  if (dockLinks.length) {
    let active = "top";
    ["showcase", "contact"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && top >= sec.offsetTop - 260) active = id;
    });
    dockLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === active));
  }
});

// 10. FAQ Accordion (Subpages)
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  const answer = item.querySelector(".faq-a");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-a").style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// 11. Copy Email & Toast
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function copyEmail() {
  navigator.clipboard.writeText("avinaba.maity0@gmail.com").then(() => showToast("Email copied to clipboard!"));
}

// 12. Interactive Contact Studio (Live IST Clock, Scope Pills & Success Morph)
const liveClock = document.getElementById("liveClock");
if (liveClock) {
  const updateClock = () => {
    const now = new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
    liveClock.textContent = `KOLKATA • ${now.toUpperCase()} IST`;
  };
  updateClock();
  setInterval(updateClock, 30000);
}

const estimateCard = document.getElementById("estimateCard");
const estService = document.getElementById("estService");
const estTime = document.getElementById("estTime");
const estBudget = document.getElementById("estBudget");
const inputService = document.getElementById("inputService");
const inputBudget = document.getElementById("inputBudget");

function pulseEstimate() {
  if (!estimateCard) return;
  estimateCard.classList.remove("pulse-update");
  void estimateCard.offsetWidth;
  estimateCard.classList.add("pulse-update");
  setTimeout(() => estimateCard.classList.remove("pulse-update"), 450);
}

document.querySelectorAll("#servicePills .choice-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#servicePills .choice-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    if (estService) estService.textContent = pill.dataset.val;
    if (estTime) estTime.textContent = pill.dataset.time;
    if (inputService) inputService.value = pill.dataset.val;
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

// Web3Forms Submission with Animated Success Card
const form = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");
const resetFormBtn = document.getElementById("resetFormBtn");

if (form) {
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) });
      const data = await res.json();
      if (data.success) {
        form.reset();
        if (contactSuccess) {
          form.hidden = true;
          contactSuccess.hidden = false;
        }
        showToast("Inquiry sent successfully!");
      } else {
        formStatus.textContent = "Something went wrong. Please email avinaba.maity0@gmail.com.";
      }
    } catch {
      formStatus.textContent = "Network error. Please email avinaba.maity0@gmail.com.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry →";
    }
  });

  if (resetFormBtn && contactSuccess) {
    resetFormBtn.addEventListener("click", () => {
      contactSuccess.hidden = true;
      form.hidden = false;
    });
  }
}
