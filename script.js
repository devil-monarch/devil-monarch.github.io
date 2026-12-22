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

// 2. Live Animated Terminal
const terminalEl = document.getElementById("terminal-output");
if (terminalEl) {
  const terminalLines = [
    { html: '<span class="t-prompt">$</span> python3 deploy_bot.py --region singapore' },
    { html: '<span class="t-muted">[INFO]</span> Loading discord.py slash commands...' },
    { html: '<span class="t-muted">[INFO]</span> Starting HTTP keep-alive server on :8080' },
    { html: '<span class="t-cyan">[SYNC]</span> 12 commands synced to private guild' },
    { html: '<span class="t-ok">[LIVE]</span> Bot online • UptimeRobot monitor active (99.9%)' },
    { html: '<span class="t-prompt">$</span> <span class="t-muted">Ready for your next project</span><span class="cursor"></span>' }
  ];

  let lineIdx = 0;
  function renderNextLine() {
    if (lineIdx < terminalLines.length) {
      const div = document.createElement("div");
      div.className = "t-line";
      div.innerHTML = terminalLines[lineIdx].html;
      terminalEl.appendChild(div);
      lineIdx++;
      setTimeout(renderNextLine, 480);
    }
  }
  setTimeout(renderNextLine, 400);
}

// 3. Interactive Particle Canvas (Mouse-Reactive Emerald Network)
const canvas = document.getElementById("particle-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  const mouse = { x: null, y: null, radius: 130 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  const count = window.innerWidth < 768 ? 28 : 55;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.8;
          p.y += (dy / dist) * force * 1.8;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(16, 185, 129, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - dist / 120) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// 4. Lenis Smooth Scroll + GSAP ScrollTrigger Engine
const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
const hasLenis = typeof Lenis !== "undefined";
let lenisInstance = null;

if (hasLenis) {
  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  if (hasGSAP) {
    lenisInstance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenisInstance.scrollTo(targetEl, { offset: -72 });
        }
      }
    });
  });
}

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Entrance Timeline
  if (document.querySelector(".hero-anim")) {
    gsap.from(".hero-anim", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  // Layered Parallax Scrubbing
  document.querySelectorAll("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.15;
    gsap.to(el, {
      y: () => speed * 260,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-cinematic",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  });

  // Scroll-Triggered Section Reveals
  document.querySelectorAll(".reveal").forEach((section) => {
    gsap.to(section, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        once: true
      }
    });
  });

  // Staggered Card Grids
  document.querySelectorAll(".stagger-group").forEach((group) => {
    const items = group.querySelectorAll(".stagger-item");
    if (items.length) {
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: group,
          start: "top 82%",
          once: true
        }
      });
    }
  });
} else {
  // Fallback Reveal for Subpages without GSAP
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// 5. Top Scroll Progress Bar & Chapter Rail
const progressBar = document.getElementById("scrollProgress");
const chapterDots = document.querySelectorAll(".chapter-dot");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docHeight > 0) {
    progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  }

  if (chapterDots.length) {
    let current = "top";
    ["services", "process", "projects", "contact"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && scrollTop >= sec.offsetTop - 220) current = id;
    });
    chapterDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.chapter === current);
    });
  }
});

// 6. Cursor-Tracking Spotlight on Cards
document.querySelectorAll(".spotlight").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// 7. Project Filter Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const projectCards = document.querySelectorAll(".project-card");

if (tabBtns.length) {
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
      if (hasGSAP) ScrollTrigger.refresh();
    });
  });
}

// 8. FAQ Accordion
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

// 9. Toast Helper & Copy Email
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

function copyEmail() {
  navigator.clipboard.writeText("avinaba.maity0@gmail.com").then(() => {
    showToast("Email copied to clipboard!");
  });
}

// 10. Contact Form Submission (Web3Forms)
const form = document.getElementById("contactForm");
if (form) {
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    if (formData.get("access_key") === "YOUR_WEB3FORMS_ACCESS_KEY") {
      formStatus.textContent = "Form not activated yet — please email avinaba.maity0@gmail.com directly.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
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
