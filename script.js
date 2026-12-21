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

// 2. Live Animated Terminal (runs only on pages with #terminal-output)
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
      setTimeout(renderNextLine, 520);
    }
  }
  setTimeout(renderNextLine, 350);
}

// 3. Cursor-Tracking Spotlight on Cards
document.querySelectorAll(".spotlight").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// 4. Scroll-Triggered Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 5. Project Filter Tabs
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
    });
  });
}

// 6. FAQ Accordion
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

// 7. Toast Helper & Copy Email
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

// 8. Contact Form Submission (Web3Forms)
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
