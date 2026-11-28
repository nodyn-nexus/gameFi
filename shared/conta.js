// Conta partilhada entre os jogos (Viali e Plus).
// Um jogador criado num jogo fica com conta em todos.
// Cada jogo guarda os seus dados dentro do jogador: p.viali, p.plus, ...
(() => {
  "use strict";

  const KEY = "vi-conta";
  const OLD_VIALI = "vi-players";
  const OLD_PLUS = "plus-players";
  const OLD_PLUS_LEGACY = "plus-komidex";
  const OLD_VIALI_BEST = "vi-ship-best";
  const AGE_MIN = 3;
  const AGE_MAX = 14;
  const AVATARS = ["🦊", "🐼", "🦁", "🐸", "🐙", "🦄", "🐯", "🐨", "🐧", "🦖", "🐬", "🦉"];

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (err) {
      return null;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {}
  }

  function cleanName(name) {
    return String(name || "").replace(/\s+/g, " ").trim().slice(0, 16);
  }

  function cleanAge(age) {
    const n = Math.round(Number(age));
    if (!Number.isFinite(n) || n < AGE_MIN || n > AGE_MAX) return null;
    return n;
  }

  function sameName(a, b) {
    return a.toLocaleLowerCase("pt-PT") === b.toLocaleLowerCase("pt-PT");
  }

  // Reset geral: quando a versão dos dados muda, todos os jogadores e
  // progressos guardados neste aparelho são apagados e começa-se do zero.
  // Para voltar a apagar tudo no futuro, basta subir este número.
  const DATA_VERSION = 2;

  function freshStore() {
    return { version: DATA_VERSION, current: null, players: [] };
  }

  function load() {
    const raw = readJson(KEY);
    if (raw && raw.version === DATA_VERSION && Array.isArray(raw.players)) return raw;
    [KEY, OLD_VIALI, OLD_PLUS, OLD_PLUS_LEGACY, OLD_VIALI_BEST].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (err) {}
    });
    const store = freshStore();
    writeJson(KEY, store);
    return store;
  }

  let store = load();

  // Bónus que cada carta Komidex (ganha no Plus) dá no Viali.
  // Carta normal = nível 1, carta dourada = nível 2.
  const VIALI_PERKS = [
    { id: "zeus", god: "Zeus", name: "Raio", normal: "Dispara mais depressa.", gold: "Dispara muito mais depressa." },
    { id: "athena", god: "Atena", name: "Égide", normal: "Recebe 10% menos dano.", gold: "Recebe 20% menos dano." },
    { id: "poseidon", god: "Poseidon", name: "Maré", normal: "+15 de vida máxima.", gold: "+30 de vida máxima." },
    { id: "apolo", god: "Apolo", name: "Luz", normal: "Tiros 15% mais fortes.", gold: "Tiros 30% mais fortes." },
    { id: "artemis", god: "Ártemis", name: "Foco", normal: "Dispara 2 tiros de cada vez.", gold: "Dispara 3 tiros em leque." },
    { id: "hermes", god: "Hermes", name: "Asas", normal: "Nave 12% mais rápida.", gold: "Nave 25% mais rápida." },
    { id: "demeter", god: "Deméter", name: "Colheita", normal: "Caem mais prémios dos inimigos.", gold: "Caem o dobro dos prémios." },
    { id: "hefesto", god: "Hefesto", name: "Forja", normal: "Começa com +1 bomba e +1 ogiva.", gold: "Começa com +2 bombas e +2 ogivas." },
    { id: "itzamna", god: "Itzamná", name: "Glifo", normal: "Ganha 10% mais pontos.", gold: "Ganha 20% mais pontos." },
    { id: "ixchel", god: "Ixchel", name: "Tear", normal: "Os reparos curam mais 50%.", gold: "Os reparos curam o dobro." },
    { id: "kukulkan", god: "Kukulkán", name: "Vento", normal: "O escudo dura 7 segundos.", gold: "O escudo dura 9 segundos." },
    { id: "chaac", god: "Chaac", name: "Chuva", normal: "A nave repara-se devagar.", gold: "A nave repara-se mais depressa." },
    { id: "kinich", god: "Kinich Ahau", name: "Sol", normal: "Bombas com explosão 25% maior.", gold: "Bombas com explosão 50% maior." },
    { id: "yumkaax", god: "Yum Kaax", name: "Milho", normal: "Começa com +1 escudo.", gold: "Começa com +2 escudos." },
    { id: "ahmuzen", god: "Ah Muzen Cab", name: "Mel", normal: "Ogivas 30% mais fortes.", gold: "Ogivas 60% mais fortes." },
    { id: "ixmucane", god: "Ixmucane", name: "Saber", normal: "Uma vez por jogo, salva a nave com 40% de vida.", gold: "Uma vez por jogo, salva a nave com 70% de vida." },
  ];

  const Conta = {
    AGE_MIN,
    AGE_MAX,
    AVATARS,
    VIALI_PERKS,
    // 0 = sem carta, 1 = carta normal, 2 = carta dourada.
    cardLevel(p, id) {
      const rank = p && p.plus && p.plus.cards ? p.plus.cards[id] : null;
      return rank === "gold" ? 2 : rank ? 1 : 0;
    },
    perk(id) {
      return VIALI_PERKS.find((x) => x.id === id) || null;
    },
    players() {
      return store.players;
    },
    current() {
      return store.players.find((p) => p.id === store.current) || null;
    },
    select(id) {
      if (store.players.some((p) => p.id === id)) {
        store.current = id;
        Conta.save();
      }
      return Conta.current();
    },
    // Cria o jogador. Se o nome já existir, só atualiza a idade e o avatar e escolhe-o.
    create(name, age, avatar) {
      const clean = cleanName(name);
      const a = cleanAge(age);
      if (!clean) return { error: "Escreve o nome." };
      if (a == null) return { error: "Escolhe a idade." };
      const ava = AVATARS.includes(avatar) ? avatar : AVATARS[store.players.length % AVATARS.length];
      let p = store.players.find((x) => sameName(x.name, clean));
      if (p) {
        p.age = a;
        p.avatar = ava;
      } else {
        p = { id: "p" + Date.now(), name: clean, age: a, avatar: ava, viali: null, plus: null };
        store.players.push(p);
      }
      store.current = p.id;
      Conta.save();
      return { player: p };
    },
    // Apaga um jogador e tudo o que ele ganhou.
    remove(id) {
      store.players = store.players.filter((p) => p.id !== id);
      if (store.current === id) store.current = null;
      Conta.save();
    },
    save() {
      writeJson(KEY, store);
    },
    label(p) {
      return p.name + (p.age ? " · " + p.age + " anos" : "");
    },
    avatar(p) {
      return (p && p.avatar) || "🙂";
    },
    stars(p) {
      return (p && p.plus && p.plus.stars) || 0;
    },
    cards(p) {
      return p && p.plus && p.plus.cards ? Object.keys(p.plus.cards).length : 0;
    },
    // Nos jogos: sem jogador escolhido, volta ao ecrã inicial.
    require(homeUrl) {
      const p = Conta.current();
      if (!p) location.replace(homeUrl);
      return p;
    },
    // Uma barra com o avatar e o nome do jogador (para os menus dos jogos).
    chip(p) {
      const chip = document.createElement("span");
      chip.className = "chip";
      const ava = document.createElement("span");
      ava.className = "ava";
      ava.textContent = Conta.avatar(p);
      const name = document.createElement("span");
      name.textContent = p ? p.name : "Sem jogador";
      chip.appendChild(ava);
      chip.appendChild(name);
      return chip;
    },
  };

  window.Conta = Conta;
})();
