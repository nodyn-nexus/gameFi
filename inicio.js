// Ecrã inicial: escolher (ou criar) o jogador e depois o jogo.
(() => {
  "use strict";

  const Conta = window.Conta;
  const $ = (id) => document.getElementById(id);
  const screens = { players: $("scr-players"), new: $("scr-new"), games: $("scr-games") };
  let managing = false;
  let pickAge = null;
  let pickAva = null;

  function show(name) {
    Object.keys(screens).forEach((k) => { screens[k].hidden = k !== name; });
    window.scrollTo(0, 0);
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---------- Quem vai jogar? ----------
  function renderPlayers() {
    const grid = $("player-grid");
    grid.innerHTML = "";
    Conta.players().forEach((p, i) => {
      const b = el("button", "player");
      b.type = "button";
      b.style.animationDelay = i * 0.05 + "s";
      b.appendChild(el("span", "ava", Conta.avatar(p)));
      b.appendChild(el("span", "name", p.name));
      b.appendChild(el("span", "meta", (p.age ? p.age + " anos · " : "") + "⭐ " + Conta.stars(p)));
      if (managing) {
        const del = el("span", "del", "✕");
        del.setAttribute("role", "button");
        del.setAttribute("aria-label", "Apagar " + p.name);
        b.appendChild(del);
      }
      b.addEventListener("click", () => {
        if (managing) {
          if (window.confirm("Apagar o jogador " + p.name + "? Perde as estrelas, as cartas e o recorde. Não dá para desfazer.")) {
            Conta.remove(p.id);
            renderPlayers();
          }
          return;
        }
        Conta.select(p.id);
        renderGames();
        show("games");
      });
      grid.appendChild(b);
    });
    const add = el("button", "player add");
    add.type = "button";
    add.appendChild(el("span", "ava", "+"));
    add.appendChild(el("span", "name", "Novo"));
    add.appendChild(el("span", "meta", "jogador"));
    add.addEventListener("click", openNew);
    grid.appendChild(add);
    $("btn-manage").hidden = Conta.players().length === 0;
    $("btn-manage").textContent = managing ? "Pronto" : "Gerir jogadores";
  }

  // ---------- Novo jogador ----------
  function openNew() {
    managing = false;
    pickAge = null;
    pickAva = Conta.AVATARS[Conta.players().length % Conta.AVATARS.length];
    $("new-name").value = "";
    $("new-error").hidden = true;
    renderPickers();
    show("new");
  }

  function renderPickers() {
    const ages = $("age-grid");
    ages.innerHTML = "";
    for (let a = Conta.AGE_MIN; a <= Conta.AGE_MAX; a++) {
      const b = el("button", a === pickAge ? "on" : "", String(a));
      b.type = "button";
      b.addEventListener("click", () => { pickAge = a; renderPickers(); });
      ages.appendChild(b);
    }
    const avas = $("ava-grid");
    avas.innerHTML = "";
    Conta.AVATARS.forEach((a) => {
      const b = el("button", a === pickAva ? "on" : "", a);
      b.type = "button";
      b.setAttribute("aria-label", "Animal " + a);
      b.addEventListener("click", () => { pickAva = a; renderPickers(); });
      avas.appendChild(b);
    });
  }

  $("form-new").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = Conta.create($("new-name").value, pickAge, pickAva);
    if (res.error) {
      $("new-error").textContent = res.error;
      $("new-error").hidden = false;
      return;
    }
    renderGames();
    show("games");
  });

  $("btn-new-back").addEventListener("click", () => {
    renderPlayers();
    show("players");
  });

  $("btn-manage").addEventListener("click", () => {
    managing = !managing;
    renderPlayers();
  });

  // ---------- Escolher jogo ----------
  function renderGames() {
    const p = Conta.current();
    if (!p) return;
    const chipBox = $("me-chip");
    chipBox.innerHTML = "";
    chipBox.appendChild(Conta.chip(p));
    $("hello").textContent = "Olá, " + p.name + "!";
    const best = p.viali && p.viali.best ? p.viali.best : 0;
    $("stat-viali").textContent = "🏆 Recorde " + best;
    $("stat-plus").textContent = "⭐ " + Conta.stars(p) + " · 🃏 " + Conta.cards(p) + "/16";
  }

  $("btn-switch").addEventListener("click", () => {
    renderPlayers();
    show("players");
  });

  // ---------- Arranque ----------
  if (location.hash === "#jogadores" || !Conta.current()) {
    renderPlayers();
    if (Conta.players().length === 0) openNew();
    else show("players");
  } else {
    renderGames();
    show("games");
  }
})();
