// Efeitos pequenos partilhados.
(() => {
  "use strict";

  // Reinicia uma animação CSS num elemento (para poder repetir).
  function play(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  window.Fx = { play };
})();
