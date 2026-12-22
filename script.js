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

// 2. Custom Magnetic Cursor (Desktop)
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
}

// 3. KAGE-Style 01-04 Live Scene Switcher + Mouse 3D Depth
const scenes = [
  {
    kicker: "01 // PYTHON SYSTEMS & AUTOMATION",
    title: "MONARCH",
    desc: "Engineering custom Python Discord bots, automated web scrapers, and clean Figma prototypes built for 24/7 reliability.",
    tint: "radial-gradient(circle at 50% 30%, rgba(16, 185, 129, 0.16), transparent 65%)",
    filter: "brightness(0.84) contrast(1.08) hue-rotate(0deg)"
  },
  {
    kicker: "02 // DISCORD.PY • 24/7 RENDER CLOUD",
    title: "AUTOMATE",
    desc: "Slash commands, ticket systems, moderation logs, and external API integrations deployed with UptimeRobot keep-alive.",
    tint: "radial-gradient(circle at 50% 30%, rgba(6, 182, 212, 0.22), transparent 65%)",
    filter: "brightness(0.82) contrast(1.12) hue-rotate(18deg)"
  },
  {
    kicker: "03 // PLAYWRIGHT • PANDAS • EXCEL",
    title: "EXTRACT",
    desc: "Turn dynamic JavaScript websites and directories into clean, deduplicated Excel, CSV, and JSON datasets.",
    tint: "radial-gradient(circle at 50% 30%, rgba(52, 211, 153, 0.2), transparent 65%)",
    filter: "brightness(0.78) contrast(1.15) hue-rotate(-14deg)"
  },
  {
    kicker: "04 // FIGMA • INTERACTIVE PROTOTYPES",
    title: "DESIGN",
    desc: "Dark-mode UI systems, wireframes, and clickable user flows engineered for conversion and developer handoff.",
    tint: "radial-gradient(circle at 50% 30%, rgba(99, 102, 241, 0.22), transparent 65%)",
    filter: "brightness(0.8) contrast(1.1) hue-rotate(42deg)"
  }
];

const switchBtns = document.querySelectorAll(".switch-btn");
const sceneKicker = document.getElementById("sceneKicker");
const sceneGiantTitle = document.getElementById("sceneGiantTitle");
const sceneDesc = document.getElementById("sceneDesc");
const sceneTint = document.getElementById("sceneTint");
const sceneBgImg = document.getElementById("sceneBgImg");

if (switchBtns.length && sceneGiantTitle) {
  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.scene, 10);
      const s = scenes[idx];
      switchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      sceneGiantTitle.style.opacity = "0";
      sceneGiantTitle.style.transform = "translateY(14px)";
      setTimeout(() => {
        sceneKicker.textContent = s.kicker;
        sceneGiantTitle.textContent = s.title;
        sceneDesc.textContent = s.desc;
        sceneTint.style.background = s.tint;
        sceneBgImg.style.filter = s.filter;
        sceneGiantTitle.style.opacity = "1";
        sceneGiantTitle.style.transform = "translateY(0)";
      }, 220);
    });
  });
}

// Mouse 3D Parallax on Hero Scene
const sceneBgWrap = document.getElementById("sceneBgWrap");
const sceneTitleLayer = document.getElementById("sceneTitleLayer");
if (sceneBgWrap && sceneTitleLayer && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    sceneBgWrap.style.transform = `translate3d(${x * -14}px, ${y * -10}px, 0) scale(1.04)`;
    sceneTitleLayer.style.transform = `translate(calc(-50% + ${x * 16}px), calc(-50% + ${y * 10}px))`;
  });
}

// 4. Interactive Split-Screen Showcase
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
      stageImg.style.opacity = "0.25";
      setTimeout(() => {
        stageImg.src = item.dataset.img;
        stageTag.textContent = item.dataset.tag;
        stageTitle.textContent = item.dataset.title;
        stagePrice.textContent = item.dataset.price;
        stageImg.style.opacity = "1";
      }, 160);
    };
    item.addEventListener("mouseenter", activate);
    item.addEventListener("focus", activate);
  });
}

// 5. Floating Embers Particle Canvas
const canvas = document.getElementById("particle-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener("resize", resize);

  const count = window.innerWidth < 768 ? 22 : 42;
  const embers = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.6,
    vy: -(Math.random() * 0.45 + 0.15),
    vx: (Math.random() - 0.5) * 0.25,
    a: Math.random() * 0.5 + 0.2
  }));

  function drawEmbers() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    embers.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(52, 211, 153, ${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(drawEmbers);
  }
  drawEmbers();
}

// 6. Lenis + GSAP ScrollTrigger Pinned Chapter
const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
const hasLenis = typeof Lenis !== "undefined";

if (hasLenis) {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGSAP) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger);

  // Pinned Scroll-Scrubbed Chapter (Desktop)
  if (document.querySelector(".pinned-chapter") && window.innerWidth > 900) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".pinned-chapter",
        start: "top top",
        end: "+=1400",
        pin: true,
        scrub: true
      }
    });

    tl.to("#pinnedImg", { scale: 1.18, ease: "none" }, 0)
      .fromTo("#pillar1", { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, onStart: () => document.getElementById("pillar1")?.classList.add("lit") }, 0.1)
      .fromTo("#pillar2", { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, onStart: () => document.getElementById("pillar2")?.classList.add("lit") }, 0.4)
      .fromTo("#pillar3", { opacity: 0.25, y: 30 }, { opacity: 1, y: 0, onStart: () => document.getElementById("pillar3")?.classList.add("lit") }, 0.7);
  }

  document.querySelectorAll(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 86%", once: true }
    });
  });
} else {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

// 7. Scroll Progress Bar
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docH > 0) progressBar.style.width = `${(window.scrollY / docH) * 100}%`;
});

// 8. FAQ Accordion (for subpages)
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

// 9. Toast & Copy Email
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

function copyEmail() {
  navigator.clipboard.writeText("avinaba.maity0@gmail.com").then(() => showToast("Email copied to clipboard!"));
}

// 10. Web3Forms Contact Form
const form = document.getElementById("contactForm");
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
        formStatus.textContent = "Message sent! I'll reply within 24 hours.";
        showToast("Message sent successfully!");
      } else {
        formStatus.textContent = "Something went wrong. Please email me directly.";
      }
    } catch {
      formStatus.textContent = "Network error. Please email avinaba.maity0@gmail.com.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}
