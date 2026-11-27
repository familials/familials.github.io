const WIN_MODES = {
  last2: {
    lit: [2, 3],
    caption:
      "<strong>2 Últimas cifras:</strong> aciertas los dos últimos números del sorteo oficial.",
  },
  first2: {
    lit: [0, 1],
    caption:
      "<strong>2 Primeras cifras:</strong> aciertas los dos primeros números del sorteo oficial.",
  },
  middle2: {
    lit: [1, 2],
    caption:
      "<strong>Cifras del medio:</strong> aciertas las dos cifras centrales del número ganador.",
  },
  ends2: {
    lit: [0, 3],
    caption:
      "<strong>Extremos:</strong> aciertas la primera y la última cifra del resultado oficial.",
  },
};

// Interactive 4-ball mode selector
const modeButtons = document.querySelectorAll(".mode-btn");
const balls = document.querySelectorAll(".balls-stage .gold-ball");
const captionEl = document.getElementById("balls-caption");

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.mode;
    const config = WIN_MODES[key];
    if (!config) return;

    modeButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    balls.forEach((ball, index) => {
      ball.classList.toggle("is-lit", config.lit.includes(index));
    });

    if (captionEl) {
      captionEl.innerHTML = config.caption;
    }
  });
});

// Accessible FAQ accordion
const faqTriggers = document.querySelectorAll(".faq-trigger");

faqTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;

    trigger.setAttribute("aria-expanded", String(!isOpen));
    if (panel) {
      panel.hidden = isOpen;
    }
  });
});

// Subtle scroll reveal
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}
