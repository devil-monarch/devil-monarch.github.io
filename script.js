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

// 2. Live Studio Terminal
const terminalEl = document.getElementById("terminal-output");
if (terminalEl) {
  const lines = [
    { html: '<span class="t-prompt">$</span> python3 deploy.py --env production' },
    { html: '<span class="t-muted">[OK]</span> discord.py slash commands synced (12)' },
    { html: '<span class="t-muted">[OK]</span> playwright headless scraper ready' },
    { html: '<span class="t-cyan">[NET]</span> Render keep-alive active • 99.9% uptime' },
    { html: '<span class="t-ok">[READY]</span> Accepting new freelance builds<span class="cursor"></span>' }
  ];
  let i = 0;
  const tick = () => {
    if (i < lines.length) {
      const div = document.createElement("div");
      div.className = "t-line";
      div.innerHTML = lines[i++].html;
      terminalEl.appendChild(div);
      setTimeout(tick, 380);
    }
  };
  setTimeout(tick, 250);
}

// 3. Interactive Service Studio Switcher (Zero Extra Scrolling)
const servicesData = {
  discord: {
    index: "SERVICE 01",
    price: "From $30 / ₹2,500",
    title: "Custom Python Discord Bots",
    desc: "Modern slash commands, interactive buttons & modals, private ticket systems, moderation logs, and external API integrations—hosted 24/7 on Render.",
    badge: "DISCORD.PY • RENDER CLOUD",
    img: "images/discord-bot.png",
    url: "discord-bots.html",
    list: [
      "Slash commands, custom embeds & dropdown menus",
      "Auto-roles, verification, tickets & audit logs",
      "SQLite / API integrations + 24/7 cloud deployment"
    ]
  },
  scraping: {
    index: "SERVICE 02",
    price: "From $30 / ₹2,500",
    title: "Python Web Scraping Pipelines",
    desc: "Automated scrapers for static and JavaScript-heavy websites that collect clean, deduplicated datasets directly into Excel, CSV, JSON, or Google Sheets.",
    badge: "PLAYWRIGHT • BEAUTIFULSOUP • PANDAS",
    img: "images/web-scraping.png",
    url: "web-scraping.html",
    list: [
      "Handles dynamic JavaScript, pagination & search filters",
      "Deduplicated, formatted Excel (.xlsx), CSV, or JSON",
      "Reusable Python source code + clear README setup guide"
    ]
  },
  uiux: {
    index: "SERVICE 03",
    price: "From $25 / ₹2,000",
    title: "Figma UI/UX Prototyping",
    desc: "Structured wireframes, cohesive dark/light design systems, and clickable prototypes crafted in Figma so you can validate your product before writing code.",
    badge: "FIGMA • WIREFRAMES • DESIGN SYSTEMS",
    img: "images/hero-scene.png",
    url: "ui-ux.html",
    list: [
      "Clean web & mobile screens with clear visual hierarchy",
      "Interactive clickable Figma prototype for user testing",
      "Reusable typography, color & spacing style guide"
    ]
  }
};

const studioTabs = document.querySelectorAll(".studio-tab");
const stageImg = document.getElementById("stageImg");
const stageBadge = document.getElementById("stageBadge");
const detailIndex = document.getElementById("detailIndex");
const detailPrice = document.getElementById("detailPrice");
const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDesc");
const detailList = document.getElementById("detailList");
const detailPageBtn = document.getElementById("detailPageBtn");

if (studioTabs.length && stageImg) {
  studioTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const data = servicesData[tab.dataset.service];
      if (!data) return;

      studioTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      stageImg.style.opacity = "0.2";
      setTimeout(() => {
        stageImg.src = data.img;
        stageBadge.textContent = data.badge;
        detailIndex.textContent = data.index;
        detailPrice.textContent = data.price;
        detailTitle.textContent = data.title;
        detailDesc.textContent = data.desc;
        detailPageBtn.href = data.url;
        detailList.innerHTML = data.list.map((item) => `<li>${item}</li>`).join("");
        stageImg.style.opacity = "1";
      }, 160);
    });
  });
}

// 4. Subtle 3D Tilt on Studio Cards & Stage (Desktop)
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  });

  // Subtle Hero Backdrop Parallax
  const heroBg = document.getElementById("sceneBgWrap");
  if (heroBg) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -14;
      const y = (e.clientY / window.innerHeight - 0.5) * -10;
      heroBg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
    });
  }
}

// 5. Linear-Style Mouse Spotlight on Cards
document.querySelectorAll(".spotlight").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// 6. Subtle Ambient Dust Particles
const canvas = document.getElementById("particle-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener("resize", resize);

  const count = window.innerWidth < 768 ? 16 : 28;
  const dots = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.5,
    vy: -(Math.random() * 0.28 + 0.08),
    a: Math.random() * 0.28 + 0.08
  }));

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach((d) => {
      d.y += d.vy;
      if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${d.a})`;
      ctx.fill();
    });
    requestAnimationFrame(loop);
  }
  loop();
}

// 7. Scroll Progress & Floating Dock Active State
const progressBar = document.getElementById("scrollProgress");
const dockLinks = document.querySelectorAll(".dock-link");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docH > 0) progressBar.style.width = `${(scrollTop / docH) * 100}%`;

  if (dockLinks.length) {
    let active = "top";
    ["studio", "contact"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && scrollTop >= sec.offsetTop - 260) active = id;
    });
    dockLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === active));
  }
});

// 8. FAQ Accordion (Subpages)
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

// 9. Copy Email & Toast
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

// 10. Web3Forms Submission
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
        formStatus.textContent = "Message sent! I'll reply within 12–24 hours.";
        showToast("Inquiry sent!");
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
}
