// Efeitos pequenos partilhados: confetes.
(() => {
  "use strict";

  const COLORS = ["#ffc93c", "#3ccf7a", "#3fa9ff", "#ff7ac6", "#9b6bff", "#ff9a3c", "#ffffff"];

  function confetti(count) {
    const n = count || 60;
    const box = document.createElement("div");
    box.className = "confetti";
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = COLORS[i % COLORS.length];
      p.style.animationDelay = Math.random() * 0.4 + "s";
      p.style.animationDuration = 1.2 + Math.random() * 1.1 + "s";
      p.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
      if (Math.random() < 0.3) p.style.borderRadius = "50%";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3200);
  }

  // Reinicia uma animação CSS num elemento (para poder repetir).
  function play(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  window.Fx = { confetti, play };
})();
