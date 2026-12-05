(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const el = {
    hud: document.getElementById("hud"),
    level: document.getElementById("level"),
    score: document.getElementById("score"),
    wave: document.getElementById("wave"),
    best: document.getElementById("best"),
    hp: document.getElementById("hp-bar"),
    bombs: document.getElementById("bombs"),
    warheads: document.getElementById("warheads"),
    shields: document.getElementById("shields"),
    toast: document.getElementById("toast"),
    menu: document.getElementById("menu"),
    pause: document.getElementById("pause"),
    over: document.getElementById("over"),
    overScore: document.getElementById("over-score"),
    overLevel: document.getElementById("over-level"),
    overBest: document.getElementById("over-best-note"),
    levelup: document.getElementById("levelup"),
    levelupTitle: document.getElementById("levelup-title"),
    levelupName: document.getElementById("levelup-name"),
    levelupScore: document.getElementById("levelup-score"),
    touch: document.getElementById("touch"),
    stick: document.getElementById("stick"),
    knob: document.getElementById("stick-knob"),
    btnFire: document.getElementById("btn-fire"),
  };

  const Conta = window.Conta;
  const HOME = "../index.html";
  // Sem jogador escolhido, volta ao ecrã inicial para escolher um.
  if (!Conta.require(HOME)) return;
  const SHIELD_RX = 144;
  const SHIELD_RY = 96;
  const keys = new Set();
  const pad = { ax: 0, ay: 0, fire: false, id: null };
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  let W = 0;
  let H = 0;
  let state = "menu";
  let last = 0;
  let shake = 0;
  let toastT = 0;
  let audioCtx = null;
  let starScroll = 0;
  let anim = 0;

  const stars = [];
  const shots = [];
  const bombs = [];
  const warheads = [];
  const blasts = [];
  const enemies = [];
  const eShots = [];
  const particles = [];
  const floats = [];
  const pickups = [];
  const asteroids = [];
  const nebulae = [];
  const debris = [];
  const satellites = [];
  const stations = [];
  const dust = [];

  const ship = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    hp: 100,
    maxHp: 100,
    fireCd: 0,
    bombCd: 0,
    ogivaCd: 0,
    invuln: 0,
    bombs: 3,
    ogivas: 2,
    shields: 2,
    shield: 0,
    shieldCd: 0,
  };

  let score = 0;
  let best = 0;
  let revived = false;
  let level = 1;
  let wave = 1;
  let spawnLeft = 0;
  let spawnCd = 0;
  let wavePause = 0;

  el.best.textContent = String(best);

  function currentPlayer() {
    return Conta.current();
  }

  // Dados do Viali dentro da conta do jogador.
  function vialiData(p) {
    if (!p.viali) p.viali = { best: 0, run: null };
    return p.viali;
  }

  // Facilidade pela idade: crianças mais novas têm inimigos mais lentos,
  // disparos mais lentos e menos dano. 1 = normal.
  function ageEase() {
    const p = currentPlayer();
    const age = p && p.age;
    if (!age) return 1;
    if (age <= 5) return 0.6;
    if (age <= 7) return 0.72;
    if (age <= 9) return 0.86;
    return 1;
  }

  // Nível do bónus Komidex de um deus: 0 sem carta, 1 normal, 2 dourada.
  function pk(id) {
    return Conta.cardLevel(currentPlayer(), id);
  }

  function activePerks() {
    return Conta.VIALI_PERKS.filter((x) => pk(x.id) > 0);
  }

  function baseMaxHp() {
    return 100 + 15 * pk("poseidon");
  }

  // O que o jogador recebe ao passar de nível.
  function nextLevelStats() {
    return {
      level: level + 1,
      wave: 1,
      hp: Math.min(ship.maxHp, ship.hp + 28),
      bombs: Math.min(5, ship.bombs + 1),
      ogivas: Math.min(4, ship.ogivas + 1),
      shields: Math.min(5, ship.shields + 1),
    };
  }

  function snapshotRun() {
    // No ecrã de nível limpo já se grava o nível seguinte,
    // para o bónus não se ganhar outra vez ao continuar.
    if (state === "levelup") return Object.assign({ score, revived }, nextLevelStats());
    return {
      score,
      revived,
      level,
      wave,
      hp: ship.hp,
      bombs: ship.bombs,
      ogivas: ship.ogivas,
      shields: ship.shields,
    };
  }

  function persistRun() {
    const p = currentPlayer();
    if (!p) return;
    const d = vialiData(p);
    d.run = snapshotRun();
    d.best = Math.max(d.best || 0, score);
    Conta.save();
  }

  function clearRun() {
    const p = currentPlayer();
    if (!p) return;
    const d = vialiData(p);
    d.run = null;
    d.best = Math.max(d.best || 0, score);
    Conta.save();
  }

  function applyRun(run) {
    shots.length = 0;
    bombs.length = 0;
    warheads.length = 0;
    blasts.length = 0;
    enemies.length = 0;
    eShots.length = 0;
    particles.length = 0;
    floats.length = 0;
    pickups.length = 0;
    Object.assign(ship, {
      x: Math.max(86, W * 0.16),
      y: H / 2,
      vx: 0,
      vy: 0,
      angle: 0,
      maxHp: baseMaxHp(),
      hp: Math.min(run.hp, baseMaxHp()),
      fireCd: 0,
      bombCd: 0,
      ogivaCd: 0,
      invuln: 0,
      bombs: run.bombs,
      ogivas: run.ogivas,
      shields: run.shields,
      shield: 0,
      shieldCd: 0,
    });
    score = run.score;
    level = run.level;
    wave = run.wave;
    revived = !!run.revived;
    seedScenery();
    planWave();
    updateHud();
  }

  function refreshMenu() {
    const p = currentPlayer();
    const who = document.getElementById("who");
    const cont = document.getElementById("btn-continue");
    who.innerHTML = "";
    who.appendChild(Conta.chip(p));
    const d = p ? vialiData(p) : null;
    cont.textContent = d && d.run ? "▶ Continuar · nível " + d.run.level : "▶ Jogar";
    best = d ? d.best || 0 : 0;
    el.best.textContent = String(best);
    document.getElementById("btn-perks").textContent = "🃏 Bónus Komidex · " + activePerks().length + "/" + Conta.VIALI_PERKS.length;
    const status = document.getElementById("nave-status");
    const left = Conta.naveLeft(p);
    status.hidden = left === Infinity;
    if (left !== Infinity) {
      status.classList.toggle("locked", left <= 0);
      status.textContent = left > 0
        ? "⏱ Tens " + fmtTime(left) + " de nave hoje"
        : "🔒 Faz mais " + Conta.templesToNext(p) + (Conta.templesToNext(p) === 1 ? " templo" : " templos") + " no Plus para jogar";
    }
  }

  // ---------- Tempo de nave (regra dos pais) ----------
  let naveSaveT = 0;

  function fmtTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function naveLeft() {
    return Conta.naveLeft(currentPlayer());
  }

  // Ecrã de bloqueio: sem tempo, mostra quantos templos faltam no Plus.
  function showLock(timeUp) {
    const p = currentPlayer();
    const r = Conta.rules();
    const falta = Conta.templesToNext(p);
    document.getElementById("lock-title").textContent = timeUp ? "O tempo da nave acabou" : "A nave está a descansar";
    document.getElementById("lock-text").textContent =
      (timeUp ? "Muito bem a pilotar! " : "") +
      "Cada " + r.temples + " templos no Plus dão " + r.minutes + " minutos de nave. " +
      "Faltam " + falta + (falta === 1 ? " templo." : " templos.");
    const dots = document.getElementById("lock-dots");
    dots.innerHTML = "";
    const done = r.temples - falta;
    for (let i = 0; i < r.temples; i++) {
      const d = document.createElement("span");
      d.className = i < done ? "on" : "";
      d.textContent = "🏛️";
      dots.appendChild(d);
    }
    document.getElementById("pin-form").hidden = true;
    document.getElementById("pin-msg").hidden = true;
    resetPad();
    show("lock");
  }

  // Só deixa entrar no jogo se ainda houver tempo de nave.
  function canFly() {
    if (naveLeft() > 0) return true;
    showLock(false);
    return false;
  }

  // Conta o tempo a jogar; quando acaba, guarda o jogo e mostra o bloqueio.
  function tickNave(dt) {
    const p = currentPlayer();
    if (naveLeft() === Infinity) {
      document.getElementById("time-stat").hidden = true;
      return;
    }
    Conta.useNave(p, dt);
    const left = naveLeft();
    const stat = document.getElementById("time-stat");
    stat.hidden = false;
    stat.classList.toggle("low", left < 60);
    document.getElementById("time-left").textContent = fmtTime(left);
    naveSaveT += dt;
    if (naveSaveT > 5) {
      naveSaveT = 0;
      Conta.save();
    }
    if (left <= 0) {
      persistRun();
      state = "pause";
      showLock(true);
    }
  }

  function renderPerks() {
    const box = document.getElementById("perk-list");
    box.innerHTML = "";
    Conta.VIALI_PERKS.forEach((x) => {
      const lvl = pk(x.id);
      const row = document.createElement("div");
      row.className = "perk" + (lvl === 2 ? " gold" : lvl === 0 ? " off" : "");
      const name = document.createElement("strong");
      name.textContent = x.god + " · " + x.name;
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = lvl === 2 ? "Dourada" : lvl === 1 ? "Ativo" : "Sem carta";
      const desc = document.createElement("span");
      desc.className = "desc";
      desc.textContent = lvl === 2 ? x.gold : lvl === 1 ? x.normal + " Dourada: " + x.gold : x.normal;
      row.appendChild(name);
      row.appendChild(tag);
      row.appendChild(desc);
      box.appendChild(row);
    });
  }

  function inShield(x, y) {
    if (ship.shield <= 0) return false;
    const dx = (x - ship.x) / SHIELD_RX;
    const dy = (y - ship.y) / SHIELD_RY;
    return dx * dx + dy * dy <= 1;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vv = window.visualViewport;
    W = vv ? vv.width : window.innerWidth;
    H = vv ? vv.height : window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state !== "play" && state !== "pause") {
      ship.x = Math.max(86, W * 0.14);
    } else {
      ship.x = clamp(ship.x, 56, W - 70);
      ship.y = clamp(ship.y, 28, H - 28);
    }
  }

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function dist(ax, ay, bx, by) {
    return Math.hypot(ax - bx, ay - by);
  }

  function eachSolid(fn) {
    for (const a of asteroids) {
      if (a.z < 0.42) continue;
      fn(a, a.x, a.y, a.r * 0.9, "asteroid", asteroids);
    }
    for (const s of satellites) {
      fn(s, s.x, s.y + Math.sin(s.phase) * 8, 14, "satellite", satellites);
    }
    for (const st of stations) {
      fn(st, st.x, st.y, Math.max(26, st.w * 0.28), "station", stations);
    }
    for (const d of debris) {
      if (d.z < 0.65 || d.w < 4.5) continue;
      fn(d, d.x, d.y, Math.max(d.w, d.h) + 3, "debris", debris);
    }
  }

  function hitSolid(x, y, r) {
    let found = null;
    eachSolid((obj, sx, sy, sr, kind, list) => {
      if (found) return;
      const d = dist(x, y, sx, sy);
      if (d < r + sr) found = { x: sx, y: sy, r: sr, d: d || 0.0001, obj, kind, list };
    });
    return found;
  }

  function damageSolid(hit, dmg) {
    const obj = hit.obj;
    obj.hp -= dmg;
    obj.flash = 0.12;
    burst(hit.x, hit.y, obj.color || "#cfd6df", 7, 110);
    if (obj.hp > 0) {
      beep(210, 0.04, "triangle", 0.03);
      return false;
    }
    const i = hit.list.indexOf(obj);
    if (i >= 0) hit.list.splice(i, 1);
    burst(hit.x, hit.y, obj.color || "#c5ccd6", 20, 240);
    const pts = hit.kind === "station" ? 90 : hit.kind === "satellite" ? 45 : hit.kind === "asteroid" ? Math.round(obj.r * 2.2) : 12;
    addScore(pts, hit.x, hit.y);
    if (hit.kind === "asteroid" && obj.r > 15) {
      for (let k = 0; k < 2; k++) {
        const nr = obj.r * 0.5;
        const hp = Math.max(2, Math.ceil(nr / 3.2));
        asteroids.push({
          x: obj.x + rand(-10, 10),
          y: obj.y + rand(-10, 10),
          z: obj.z,
          r: nr,
          rot: Math.random() * 6,
          spin: rand(-1.2, 1.2),
          color: obj.color,
          hp,
          max: hp,
          flash: 0,
        });
      }
    }
    beep(150, 0.08, "square", 0.04);
    return true;
  }

  function pushOut(ent, r, solid) {
    const nx = (ent.x - solid.x) / solid.d;
    const ny = (ent.y - solid.y) / solid.d;
    const overlap = r + solid.r - solid.d;
    ent.x += nx * overlap;
    ent.y += ny * overlap;
    return { nx, ny, overlap };
  }

  function ensureAudio() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }

  function beep(freq, dur, type, gain) {
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type || "square";
    o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.04, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + dur);
  }

  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add("show");
    toastT = 1.6;
  }

  function seedStars() {
    stars.length = 0;
    for (let i = 0; i < 160; i++) {
      stars.push({ x: Math.random() * 2400, y: Math.random() * 1400, z: rand(0.25, 1.6), s: rand(0.5, 2) });
    }
  }

  function levelName(n) {
    const names = ["Órbita Baixa", "Cintura de Asteroides", "Nebulosa Violeta", "Estaleiro Abandonado", "Linha de Fogo"];
    const base = names[(n - 1) % names.length];
    return n <= 5 ? base : base + " · " + n;
  }

  function wavesInLevel(n) {
    return 3 + Math.min(n, 4);
  }

  function levelTheme(n) {
    const themes = [
      { sky0: "#050814", sky1: "#10182a", neb: [50, 90, 160], planet: [110, 140, 190], rock: "#6b7380" },
      { sky0: "#0a0806", sky1: "#1a140e", neb: [160, 100, 50], planet: [180, 120, 70], rock: "#8a6a4a" },
      { sky0: "#080610", sky1: "#1a1028", neb: [140, 70, 190], planet: [160, 90, 210], rock: "#5a4870" },
      { sky0: "#06080c", sky1: "#121820", neb: [70, 120, 130], planet: [90, 150, 160], rock: "#4a5560" },
      { sky0: "#100606", sky1: "#241010", neb: [180, 50, 40], planet: [200, 80, 60], rock: "#6a3030" },
    ];
    const t = themes[(n - 1) % themes.length];
    return t;
  }

  function seedScenery() {
    asteroids.length = 0;
    nebulae.length = 0;
    debris.length = 0;
    satellites.length = 0;
    stations.length = 0;
    dust.length = 0;
    const t = levelTheme(level);
    const rockN = level % 5 === 2 ? 16 : 9;
    for (let i = 0; i < rockN; i++) {
      const r = rand(8, 28);
      const hp = Math.max(2, Math.ceil(r / 3.2));
      asteroids.push({
        x: Math.random() * 2200,
        y: rand(40, 900),
        z: rand(0.25, 1.1),
        r,
        rot: Math.random() * Math.PI * 2,
        spin: rand(-0.4, 0.4),
        color: t.rock,
        hp,
        max: hp,
        flash: 0,
      });
    }
    for (let i = 0; i < 4; i++) {
      nebulae.push({
        x: rand(0, 1800),
        y: rand(40, 700),
        z: rand(0.12, 0.35),
        r: rand(90, 220),
        rgb: t.neb,
      });
    }
    for (let i = 0; i < 14; i++) {
      debris.push({
        x: Math.random() * 2000,
        y: rand(20, 900),
        z: rand(0.4, 1.3),
        w: rand(2, 8),
        h: rand(1, 3),
        rot: Math.random() * Math.PI,
        hp: 1,
        max: 1,
        flash: 0,
      });
    }
    for (let i = 0; i < 3; i++) {
      satellites.push({
        x: rand(200, 1800),
        y: rand(60, 500),
        z: rand(0.3, 0.7),
        phase: Math.random() * 6,
        hp: 4,
        max: 4,
        flash: 0,
      });
    }
    const stationN = level % 5 === 4 ? 2 : 1;
    for (let i = 0; i < stationN; i++) {
      const w = rand(80, 140);
      const hp = Math.max(12, Math.ceil(w / 6));
      stations.push({
        x: rand(400, 1600),
        y: rand(80, 280),
        z: 0.18 + i * 0.08,
        w,
        hp,
        max: hp,
        flash: 0,
      });
    }
    for (let i = 0; i < 40; i++) {
      dust.push({ x: Math.random() * 2000, y: rand(0, 1000), z: rand(0.8, 1.8), l: rand(8, 22) });
    }
  }

  function burst(x, y, color, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = rand(speed * 0.3, speed);
      particles.push({
        x, y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: rand(0.25, 0.7),
        max: 0.7,
        r: rand(1.2, 3.4),
        color,
      });
    }
  }

  function blast(x, y, r, dmg, color) {
    blasts.push({ x, y, r: 8, max: r, dmg, color, life: 0.35 });
    burst(x, y, color, 28, 280);
    shake = Math.max(shake, r > 140 ? 12 : 7);
  }

  function enemyStats(kind, w) {
    const s = 1 + (level - 1) * 0.16 + (w - 1) * 0.06;
    if (kind === "fighter") return { hp: 2 * s, speed: 140 + level * 10 + w * 6, r: 14, color: "#ff4d6d", score: 40, shoot: 0 };
    if (kind === "gunner") return { hp: 4 * s, speed: 90 + level * 6 + w * 4, r: 16, color: "#c77dff", score: 80, shoot: 1.6 };
    if (kind === "tank") return { hp: 12 * s, speed: 64 + level * 3, r: 22, color: "#ff9f1c", score: 130, shoot: 0 };
    return { hp: 80 * s, speed: 50 + level * 3, r: 40, color: "#ffe066", score: 900, shoot: 1.05 };
  }

  function spawnEnemy(kind) {
    const s = enemyStats(kind, wave);
    const ease = ageEase();
    enemies.push({
      kind,
      x: W + 36,
      y: rand(40, H - 40),
      hp: s.hp,
      max: s.hp,
      speed: s.speed * ease,
      r: s.r,
      color: s.color,
      score: s.score,
      shoot: s.shoot ? s.shoot / ease : 0,
      cd: rand(0.4, 1.1),
      phase: Math.random() * Math.PI * 2,
    });
  }

  function planWave() {
    const isLastWave = wave >= wavesInLevel(level);
    spawnLeft = 4 + level * 2 + wave;
    if (isLastWave) spawnLeft += 1;
    spawnCd = 0.28;
    wavePause = 0;
    toast("Nível " + level + " · Onda " + wave);
    beep(220, 0.1, "sawtooth", 0.05);
  }

  function updateHud() {
    el.level.textContent = String(level);
    el.score.textContent = String(score);
    el.wave.textContent = wave + "/" + wavesInLevel(level);
    el.best.textContent = String(Math.max(best, score));
    el.bombs.textContent = String(ship.bombs);
    el.warheads.textContent = String(ship.ogivas);
    el.shields.textContent = String(ship.shields);
    const pct = clamp((ship.hp / ship.maxHp) * 100, 0, 100);
    el.hp.style.width = pct + "%";
    el.hp.classList.toggle("low", pct <= 30);
  }

  function show(which) {
    el.menu.hidden = which !== "menu";
    document.getElementById("perks").hidden = which !== "perks";
    el.pause.hidden = which !== "pause";
    el.over.hidden = which !== "over";
    el.levelup.hidden = which !== "levelup";
    document.getElementById("lock").hidden = which !== "lock";
    el.hud.hidden = which === "menu" || which === "perks" || which === "lock";
    el.touch.hidden = !isTouch || which !== "play";
  }

  function resetRun() {
    shots.length = 0;
    bombs.length = 0;
    warheads.length = 0;
    blasts.length = 0;
    enemies.length = 0;
    eShots.length = 0;
    particles.length = 0;
    floats.length = 0;
    pickups.length = 0;
    Object.assign(ship, {
      x: Math.max(86, W * 0.16),
      y: H / 2,
      vx: 0,
      vy: 0,
      angle: 0,
      maxHp: baseMaxHp(),
      hp: baseMaxHp(),
      fireCd: 0,
      bombCd: 0,
      ogivaCd: 0,
      invuln: 0,
      bombs: Math.min(5, 3 + pk("hefesto")),
      ogivas: Math.min(4, 2 + pk("hefesto")),
      shields: Math.min(5, 2 + pk("yumkaax")),
      shield: 0,
      shieldCd: 0,
    });
    revived = false;
    score = 0;
    level = 1;
    wave = 1;
    seedScenery();
    planWave();
    updateHud();
  }

  function startGame() {
    if (!canFly()) return;
    ensureAudio();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    state = "play";
    show("play");
    resetRun();
    persistRun();
    announcePerks();
  }

  function continueGame() {
    const p = currentPlayer();
    if (!p) {
      location.href = HOME + "#jogadores";
      return;
    }
    if (!canFly()) return;
    ensureAudio();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    state = "play";
    show("play");
    const d = vialiData(p);
    if (d.run) applyRun(d.run);
    else resetRun();
    persistRun();
    announcePerks();
  }

  function announcePerks() {
    const n = activePerks().length;
    if (n > 0) setTimeout(() => toast("Komidex · " + n + (n === 1 ? " bónus ativo" : " bónus ativos")), 1700);
  }

  function gameOver() {
    state = "over";
    const isBest = score > best;
    if (isBest) best = score;
    el.overLevel.textContent = String(level);
    el.overScore.textContent = String(score);
    el.overBest.textContent = isBest ? "Novo recorde" : "Recorde " + best;
    clearRun();
    show("over");
    beep(90, 0.4, "sawtooth", 0.07);
  }

  function hurt(dmg, inv) {
    if (ship.shield > 0) {
      burst(ship.x, ship.y, "#5ce1ff", 8, 130);
      beep(560, 0.05, "sine", 0.035);
      return;
    }
    if (ship.invuln > 0) return;
    ship.hp -= dmg * (0.4 + 0.6 * ageEase()) * (1 - 0.1 * pk("athena"));
    ship.invuln = inv != null ? inv : 0.8;
    shake = inv != null && inv < 0.5 ? 5 : 9;
    burst(ship.x, ship.y, "#ffffff", 12, 200);
    beep(140, 0.1, "square", 0.06);
    if (ship.hp <= 0 && !revived && pk("ixmucane") > 0) {
      // Ixmucane salva a nave uma vez por jogo.
      revived = true;
      ship.hp = Math.round(ship.maxHp * (pk("ixmucane") === 2 ? 0.7 : 0.4));
      ship.invuln = 2;
      burst(ship.x, ship.y, "#f5d0c5", 36, 300);
      toast("Ixmucane salvou a nave!");
      beep(520, 0.25, "sine", 0.06);
    }
    updateHud();
    if (ship.hp <= 0) {
      ship.hp = 0;
      burst(ship.x, ship.y, "#5ce1ff", 40, 340);
      gameOver();
    }
  }

  function addScore(n, x, y) {
    n = Math.round(n * (1 + 0.1 * pk("itzamna")));
    score += n;
    if (x != null) floats.push({ x, y, text: "+" + n, life: 0.8 });
    updateHud();
  }

  function killEnemy(e, i) {
    enemies.splice(i, 1);
    burst(e.x, e.y, e.color, 18, 260);
    addScore(e.score, e.x, e.y);
    const luck = 1 + 0.5 * pk("demeter");
    if (Math.random() < 0.12 * luck) pickups.push({ x: e.x, y: e.y, kind: "bomb" });
    else if (Math.random() < 0.1 * luck) pickups.push({ x: e.x, y: e.y, kind: "ogiva" });
    else if (Math.random() < 0.1 * luck) pickups.push({ x: e.x, y: e.y, kind: "shield" });
    else if (Math.random() < 0.12 * luck) pickups.push({ x: e.x, y: e.y, kind: "hp" });
    beep(e.kind === "boss" ? 170 : 300, 0.08, "square", 0.045);
  }

  function completeLevel() {
    if (state !== "play") return;
    state = "levelup";
    const bonus = 400 * level;
    score += bonus;
    el.levelupTitle.textContent = "Nível " + level;
    el.levelupName.textContent = levelName(level);
    el.levelupScore.textContent = String(score);
    show("levelup");
    persistRun();
    updateHud();
    beep(440, 0.1, "sine", 0.05);
    setTimeout(() => beep(660, 0.14, "sine", 0.05), 90);
  }

  function startNextLevel() {
    const next = nextLevelStats();
    level = next.level;
    wave = next.wave;
    ship.hp = next.hp;
    ship.bombs = next.bombs;
    ship.ogivas = next.ogivas;
    ship.shields = next.shields;
    enemies.length = 0;
    eShots.length = 0;
    shots.length = 0;
    bombs.length = 0;
    warheads.length = 0;
    seedScenery();
    state = "play";
    show("play");
    planWave();
    updateHud();
    toast(levelName(level));
  }

  function maybeSpawn(dt) {
    if (wavePause > 0) {
      wavePause -= dt;
      if (wavePause <= 0) {
        if (wave >= wavesInLevel(level)) {
          completeLevel();
          return;
        }
        wave += 1;
        planWave();
        updateHud();
      }
      return;
    }
    spawnCd -= dt;
    if (spawnLeft > 0 && spawnCd <= 0) {
      let kind = "fighter";
      if (level >= 2 || wave >= 2) {
        if (Math.random() < 0.22 + level * 0.04) kind = "gunner";
      }
      if (level >= 2 && Math.random() < 0.12 + level * 0.03) kind = "tank";
      const isLastWave = wave >= wavesInLevel(level);
      if (isLastWave && spawnLeft === 1) kind = "boss";
      spawnEnemy(kind);
      spawnLeft -= 1;
      spawnCd = Math.max(0.14, 0.52 - level * 0.04 - wave * 0.015) / ageEase();
    }
    if (spawnLeft <= 0 && enemies.length === 0) {
      wavePause = 1.5;
      toast(wave >= wavesInLevel(level) ? "Setor limpo" : "Onda limpa");
    }
  }

  function fireShot() {
    if (state !== "play" || ship.fireCd > 0) return;
    ship.fireCd = 0.12 * (1 - 0.15 * pk("zeus"));
    const n = 1 + pk("artemis");
    const spread = n === 2 ? [-0.05, 0.05] : n === 3 ? [-0.12, 0, 0.12] : [0];
    for (const off of spread) {
      const a = ship.angle + off;
      shots.push({
        x: ship.x + Math.cos(a) * 46,
        y: ship.y + Math.sin(a) * 46,
        vx: Math.cos(a) * 720,
        vy: Math.sin(a) * 720,
        // Dura o tempo de atravessar o ecrã todo; some ao sair pela borda.
        life: (W + 120) / 720,
      });
    }
    beep(880, 0.03, "square", 0.018);
  }

  function launchBomb() {
    if (state !== "play" || ship.bombCd > 0 || ship.bombs <= 0) return;
    ship.bombs -= 1;
    ship.bombCd = 0.55;
    const a = ship.angle;
    bombs.push({
      x: ship.x + Math.cos(a) * 28,
      y: ship.y + Math.sin(a) * 28,
      vx: Math.cos(a) * 210,
      vy: Math.sin(a) * 210,
      fuse: 2.5,
      arm: 0.9,
      traveled: 0,
      minTravel: 240,
      r: 10,
    });
    updateHud();
    toast("Bomba");
    beep(180, 0.1, "triangle", 0.05);
  }

  function launchOgiva() {
    if (state !== "play" || ship.ogivaCd > 0 || ship.ogivas <= 0) return;
    ship.ogivas -= 1;
    ship.ogivaCd = 0.8;
    let target = null;
    for (const e of enemies) {
      if (!target || e.x < target.x) target = e;
    }
    const a = ship.angle;
    warheads.push({
      x: ship.x + Math.cos(a) * 30,
      y: ship.y + Math.sin(a) * 30,
      vx: Math.cos(a) * 340,
      vy: Math.sin(a) * 340,
      target,
      life: 3.4,
      arm: 0.75,
      traveled: 0,
      minTravel: 280,
    });
    updateHud();
    toast("Ogiva");
    beep(140, 0.12, "sawtooth", 0.055);
  }

  function activateShield() {
    if (state !== "play" || ship.shield > 0 || ship.shieldCd > 0) return;
    if (ship.shields <= 0) {
      toast("Sem escudos");
      return;
    }
    ship.shields -= 1;
    const secs = 5 + 2 * pk("kukulkan");
    ship.shield = secs;
    ship.shieldCd = 0.25;
    updateHud();
    toast("Escudo " + secs + "s");
    beep(620, 0.12, "sine", 0.05);
  }

  function applyBlastDamage() {
    for (const b of blasts) {
      if (b.hit) continue;
      if (b.r < b.max * 0.45) continue;
      b.hit = true;
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (dist(b.x, b.y, e.x, e.y) < b.max + e.r) {
          e.hp -= b.dmg;
          if (e.hp <= 0) killEnemy(e, i);
        }
      }
      for (let i = eShots.length - 1; i >= 0; i--) {
        if (dist(b.x, b.y, eShots[i].x, eShots[i].y) < b.max) eShots.splice(i, 1);
      }
      const hits = [];
      eachSolid((obj, sx, sy, sr, kind, list) => {
        if (dist(b.x, b.y, sx, sy) < b.max + sr) hits.push({ x: sx, y: sy, r: sr, d: 1, obj, kind, list });
      });
      for (const h of hits) {
        if (h.list.indexOf(h.obj) >= 0) damageSolid(h, b.dmg);
      }
    }
  }

  function updateShip(dt) {
    let ax = 0;
    let ay = 0;
    if (keys.has("KeyW")) ay -= 1;
    if (keys.has("KeyS")) ay += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) ax -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) ax += 1;
    if (keys.has("ArrowUp")) ay -= 1;
    if (keys.has("ArrowDown")) ay += 1;
    ax += pad.ax;
    ay += pad.ay;
    ax = clamp(ax, -1, 1);
    ay = clamp(ay, -1, 1);

    let pitch = 0;
    if (keys.has("ArrowUp")) pitch -= 1;
    if (keys.has("ArrowDown")) pitch += 1;
    if (pad.ay < -0.22) pitch -= 1;
    if (pad.ay > 0.22) pitch += 1;
    if (pitch !== 0) ship.angle += pitch * 3.4 * dt;
    else if (keys.has("KeyW")) ship.angle -= 1.2 * dt;
    else if (keys.has("KeyS")) ship.angle += 1.2 * dt;
    else ship.angle += (0 - ship.angle) * Math.min(1, 1.6 * dt);
    ship.angle = clamp(ship.angle, -0.98, 0.98);

    const fast = [1, 1.12, 1.25][pk("hermes")];
    const accel = 2200 * fast;
    ship.vx += ax * accel * dt;
    ship.vy += ay * accel * dt;
    ship.vx *= ax === 0 ? 0.82 : 0.9;
    ship.vy *= ay === 0 ? 0.82 : 0.9;
    ship.vx = clamp(ship.vx, -340 * fast, 360 * fast);
    ship.vy = clamp(ship.vy, -340 * fast, 340 * fast);
    const regen = pk("chaac");
    if (regen > 0 && ship.hp > 0 && ship.hp < ship.maxHp) {
      ship.hp = Math.min(ship.maxHp, ship.hp + regen * 0.6 * dt);
      el.hp.style.width = clamp((ship.hp / ship.maxHp) * 100, 0, 100) + "%";
    }
    ship.x = clamp(ship.x + ship.vx * dt, 56, W - 70);
    ship.y = clamp(ship.y + ship.vy * dt, 28, H - 28);

    const bump = hitSolid(ship.x, ship.y, 18);
    if (bump) {
      const push = pushOut(ship, 18, bump);
      ship.vx += push.nx * 140;
      ship.vy += push.ny * 140;
      ship.x = clamp(ship.x, 56, W - 70);
      ship.y = clamp(ship.y, 28, H - 28);
      hurt(6, 0.38);
    }

    ship.fireCd -= dt;
    ship.bombCd -= dt;
    ship.ogivaCd -= dt;
    ship.shieldCd -= dt;
    if (ship.shield > 0) {
      ship.shield -= dt;
      if (ship.shield <= 0) ship.shield = 0;
    }
    ship.invuln -= dt;

    if (Math.random() < 0.85) {
      const back = ship.angle + Math.PI;
      particles.push({
        x: ship.x + Math.cos(back) * 36,
        y: ship.y + Math.sin(back) * 12,
        vx: Math.cos(back) * 130 + rand(-40, 10),
        vy: Math.sin(back) * 50 + rand(-18, 18),
        life: rand(0.12, 0.28),
        max: 0.28,
        r: rand(1.2, 2.8),
        color: Math.random() > 0.45 ? "#7ad7ff" : "#ff9a3c",
      });
    }

    if (keys.has("Space") || pad.fire) fireShot();
  }

  function updateProjectiles(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0 || s.x > W + 20 || s.y < -20 || s.y > H + 20) {
        shots.splice(i, 1);
        continue;
      }
      const wall = hitSolid(s.x, s.y, 4);
      if (wall) {
        damageSolid(wall, 1);
        shots.splice(i, 1);
        continue;
      }
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        if (dist(s.x, s.y, e.x, e.y) < e.r + 5) {
          e.hp -= 1.15 * (1 + 0.15 * pk("apolo"));
          burst(s.x, s.y, "#e8ffff", 5, 90);
          shots.splice(i, 1);
          if (e.hp <= 0) killEnemy(e, j);
          break;
        }
      }
    }

    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.traveled += Math.hypot(b.vx, b.vy) * dt;
      b.fuse -= dt;
      b.arm -= dt;
      b.r = 8 + Math.sin(anim * 10) * 2;
      const armed = b.arm <= 0 && b.traveled >= b.minTravel;
      let boom = armed && (b.fuse <= 0 || b.x > W - 36);
      if (armed) {
        for (const e of enemies) {
          if (dist(b.x, b.y, e.x, e.y) < e.r + 14) boom = true;
        }
        if (hitSolid(b.x, b.y, 10)) boom = true;
      }
      if (boom) {
        blast(b.x, b.y, 160 * (1 + 0.25 * pk("kinich")), 8, "#ffd166");
        beep(90, 0.18, "sawtooth", 0.06);
        bombs.splice(i, 1);
      }
    }

    for (let i = warheads.length - 1; i >= 0; i--) {
      const o = warheads[i];
      o.life -= dt;
      o.arm -= dt;
      const armed = o.arm <= 0 && o.traveled >= o.minTravel;
      if (o.target && enemies.includes(o.target)) {
        const ang = Math.atan2(o.target.y - o.y, o.target.x - o.x);
        const spd = armed ? 460 : 320;
        o.vx = Math.cos(ang) * spd;
        o.vy = Math.sin(ang) * spd;
      } else {
        let next = null;
        for (const e of enemies) if (!next || e.x < next.x) next = e;
        o.target = next;
        o.vx = armed ? 380 : 300;
      }
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.traveled += Math.hypot(o.vx, o.vy) * dt;
      let hit = armed && (o.life <= 0 || o.x > W + 40);
      if (armed) {
        for (const e of enemies) {
          if (dist(o.x, o.y, e.x, e.y) < e.r + 12) hit = true;
        }
        if (hitSolid(o.x, o.y, 8)) hit = true;
      }
      if (hit) {
        blast(o.x, o.y, 220, 18 * (1 + 0.3 * pk("ahmuzen")), "#ff7a3d");
        beep(70, 0.22, "sawtooth", 0.07);
        warheads.splice(i, 1);
      } else if (o.x > W + 80 || o.life <= 0) {
        warheads.splice(i, 1);
      }
    }

    applyBlastDamage();

    for (let i = eShots.length - 1; i >= 0; i--) {
      const s = eShots[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0 || s.x < -20) {
        eShots.splice(i, 1);
        continue;
      }
      const wall = hitSolid(s.x, s.y, 3.5);
      if (wall) {
        damageSolid(wall, 0.5);
        burst(s.x, s.y, s.color || "#ff4d6d", 5, 70);
        eShots.splice(i, 1);
        continue;
      }
      if (inShield(s.x, s.y) || dist(s.x, s.y, ship.x, ship.y) < 18) {
        eShots.splice(i, 1);
        if (inShield(s.x, s.y)) burst(s.x, s.y, "#5ce1ff", 6, 90);
        hurt(12);
      }
    }
  }

  function updateEnemies(dt) {
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      e.phase += dt;
      e.x -= e.speed * dt;
      if (e.kind === "fighter") e.y += Math.sin(e.phase * 3) * 18 * dt;
      if (e.kind === "boss") e.y += Math.sin(e.phase * 1.4) * 40 * dt;
      e.y = clamp(e.y, 30, H - 30);
      const wall = hitSolid(e.x, e.y, e.r);
      if (wall) {
        const push = pushOut(e, e.r, wall);
        const around = e.y >= wall.y ? 1 : -1;
        e.y = clamp(e.y + around * e.speed * 0.55 * dt, 30, H - 30);
        if (push.nx > 0) e.x += push.nx * 8;
        const still = hitSolid(e.x, e.y, e.r);
        if (still) pushOut(e, e.r, still);
      }
      if (e.x < -50) {
        enemies.splice(i, 1);
        continue;
      }
      if (inShield(e.x, e.y) || dist(e.x, e.y, ship.x, ship.y) < e.r + 16) {
        hurt(e.kind === "boss" ? 24 : 16);
        e.x += 30;
      }
      if (e.shoot) {
        e.cd -= dt;
        if (e.cd <= 0) {
          e.cd = e.shoot;
          const ang = Math.atan2(ship.y - e.y, ship.x - e.x);
          const n = e.kind === "boss" ? 5 : 1;
          for (let k = 0; k < n; k++) {
            const a = n === 1 ? ang : ang + (k - 2) * 0.18;
            eShots.push({
              x: e.x,
              y: e.y,
              vx: Math.cos(a) * 240 * ageEase(),
              vy: Math.sin(a) * 240 * ageEase(),
              life: 3,
              color: e.color,
            });
          }
        }
      }
    }
  }

  function updatePickups(dt) {
    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.x -= 40 * dt;
      if (dist(p.x, p.y, ship.x, ship.y) < 28) {
        if (p.kind === "bomb") {
          ship.bombs = Math.min(5, ship.bombs + 1);
          toast("Bomba +1");
        } else if (p.kind === "ogiva") {
          ship.ogivas = Math.min(4, ship.ogivas + 1);
          toast("Ogiva +1");
        } else if (p.kind === "shield") {
          ship.shields = Math.min(5, ship.shields + 1);
          toast("Escudo +1");
        } else {
          ship.hp = Math.min(ship.maxHp, ship.hp + 24 * (1 + 0.5 * pk("ixchel")));
          toast("Reparo");
        }
        pickups.splice(i, 1);
        beep(640, 0.08, "sine", 0.05);
        updateHud();
      } else if (p.x < -20) pickups.splice(i, 1);
    }
  }

  function updateFx(dt) {
    anim += dt;
    starScroll += (70 + Math.max(0, ship.vx) * 0.22) * dt;
    const drift = (42 + Math.max(0, ship.vx) * 0.18) * dt;
    for (const a of asteroids) {
      a.x -= drift * (0.35 + a.z);
      a.rot += a.spin * dt;
      if (a.flash > 0) a.flash -= dt;
      if (a.x < -60) {
        a.x = W + rand(20, 280);
        a.y = rand(30, H - 30);
      }
    }
    for (const n of nebulae) {
      n.x -= drift * n.z;
      if (n.x < -n.r) {
        n.x = W + n.r + rand(40, 200);
        n.y = rand(40, H - 40);
      }
    }
    for (const d of debris) {
      d.x -= drift * (0.5 + d.z);
      d.rot += 0.4 * dt;
      if (d.flash > 0) d.flash -= dt;
      if (d.x < -20) {
        d.x = W + rand(10, 200);
        d.y = rand(10, H - 10);
      }
    }
    for (const s of satellites) {
      s.x -= drift * s.z;
      s.phase += dt;
      if (s.flash > 0) s.flash -= dt;
      if (s.x < -40) s.x = W + rand(80, 300);
    }
    for (const st of stations) {
      st.x -= drift * st.z;
      if (st.flash > 0) st.flash -= dt;
      if (st.x < -st.w) st.x = W + rand(200, 500);
    }
    for (const d of dust) {
      d.x -= drift * (1.2 + d.z);
      if (d.x < -30) {
        d.x = W + rand(0, 80);
        d.y = rand(0, H);
      }
    }
    shake *= Math.pow(0.05, dt);
    if (toastT > 0) {
      toastT -= dt;
      if (toastT <= 0) el.toast.classList.remove("show");
    }
    for (let i = blasts.length - 1; i >= 0; i--) {
      const b = blasts[i];
      b.r += (b.max - b.r) * Math.min(1, 10 * dt);
      b.life -= dt;
      if (b.life <= 0) blasts.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floats.length - 1; i >= 0; i--) {
      floats[i].x += 12 * dt;
      floats[i].y -= 24 * dt;
      floats[i].life -= dt;
      if (floats[i].life <= 0) floats.splice(i, 1);
    }
  }

  function metal(y0, y1, a, b, c) {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, a);
    g.addColorStop(0.45, b);
    g.addColorStop(1, c);
    return g;
  }

  function shade(hex, amt) {
    const n = hex.replace("#", "");
    const num = parseInt(n.length === 3 ? n.split("").map((ch) => ch + ch).join("") : n, 16);
    const r = clamp(((num >> 16) & 255) + amt, 0, 255);
    const g = clamp(((num >> 8) & 255) + amt, 0, 255);
    const b = clamp((num & 255) + amt, 0, 255);
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function drawExhaust(x, y, w, h) {
    const flicker = 0.72 + Math.sin(anim * 42) * 0.12 + Math.random() * 0.1;
    const g = ctx.createLinearGradient(x, y, x - w, y);
    g.addColorStop(0, "rgba(230,248,255,0.95)");
    g.addColorStop(0.25, "rgba(90,210,255,0.75)");
    g.addColorStop(0.55, "rgba(255,150,50," + 0.55 * flicker + ")");
    g.addColorStop(1, "rgba(255,80,20,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y - h * 0.35);
    ctx.quadraticCurveTo(x - w * 0.4, y, x - w * flicker, y);
    ctx.quadraticCurveTo(x - w * 0.4, y, x, y + h * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  function drawShip() {
    const flash = ship.invuln > 0 && Math.floor(ship.invuln * 18) % 2 === 0;
    ctx.save();
    ctx.translate(ship.x, ship.y);
    if (ship.shield > 0) {
      const pulse = 1 + Math.sin(anim * 11) * 0.07;
      const fade = ship.shield < 1.2 ? 0.35 + 0.5 * Math.abs(Math.sin(anim * 18)) : 0.9;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.strokeStyle = "#5ce1ff";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, SHIELD_RX * pulse, SHIELD_RY * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(92,225,255,0.14)";
      ctx.fill();
      ctx.restore();
    }
    ctx.rotate(ship.angle);
    ctx.scale(1.22, 1.22);

    drawExhaust(-30, 3, 38, 16);
    drawExhaust(-30, -2, 34, 12);

    ctx.fillStyle = metal(18, -4, "#2a323c", "#5c6774", "#9aa6b4");
    ctx.beginPath();
    ctx.moveTo(-6, 6);
    ctx.lineTo(10, 7);
    ctx.lineTo(4, 20);
    ctx.lineTo(-16, 16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = metal(-22, 4, "#d7dee6", "#7b8694", "#2c343e");
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(8, -6);
    ctx.lineTo(-4, -22);
    ctx.lineTo(-22, -14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(20,24,30,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = flash ? "#e8eef4" : metal(-11, 12, "#cfd6df", "#6f7b89", "#232b34");
    ctx.beginPath();
    ctx.moveTo(44, 0);
    ctx.bezierCurveTo(38, -5, 22, -10, 6, -11);
    ctx.bezierCurveTo(-8, -11, -24, -8, -32, -5);
    ctx.lineTo(-34, -2);
    ctx.lineTo(-34, 4);
    ctx.lineTo(-30, 6);
    ctx.bezierCurveTo(-18, 12, 2, 12, 16, 8);
    ctx.bezierCurveTo(30, 5, 40, 2, 44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(-18, -4);
    ctx.lineTo(18, -6);
    ctx.stroke();
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath();
    ctx.moveTo(-12, 3);
    ctx.lineTo(22, 1);
    ctx.stroke();

    ctx.fillStyle = "#1a222c";
    ctx.fillRect(-34, -3, 6, 7);
    ctx.fillStyle = "#3d4754";
    ctx.fillRect(-35, -2, 2, 5);

    ctx.fillStyle = "#2b333d";
    ctx.fillRect(36, -1.2, 12, 2.4);
    ctx.fillStyle = "#8aa0b0";
    ctx.fillRect(46, -1.6, 4, 3.2);

    const glass = ctx.createLinearGradient(4, -14, 18, -2);
    glass.addColorStop(0, "#d7f4ff");
    glass.addColorStop(0.35, "#3aa3c9");
    glass.addColorStop(0.7, "#163044");
    glass.addColorStop(1, "#8fd4ee");
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.ellipse(10, -8.5, 11, 5.2, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1c252e";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(7, -10, 4, 1.4, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(20,24,30,0.55)";
    ctx.fillRect(-10, -4, 26, 8.8);
    ctx.fillStyle = "#0e141c";
    ctx.fillRect(-9, -3, 24, 6.8);
    ctx.fillStyle = "#f2f5f8";
    ctx.font = "italic 800 7.5px Segoe UI, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Viali", 4, 0.5);
    ctx.fillStyle = "#5ce1ff";
    ctx.fillRect(-9, -3, 2.2, 6.8);

    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.arc(-20, 1, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7ae0a6";
    ctx.beginPath();
    ctx.arc(-16, 1, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawEnemyCraft(kind, r, color) {
    ctx.save();
    ctx.scale(-r / 16, r / 16);

    ctx.fillStyle = metal(16, -16, shade(color, -50), color, shade(color, 40));
    ctx.beginPath();
    if (kind === "boss") {
      ctx.moveTo(36, 0);
      ctx.bezierCurveTo(24, -16, -4, -18, -28, -10);
      ctx.lineTo(-34, -4);
      ctx.lineTo(-34, 8);
      ctx.lineTo(-20, 16);
      ctx.lineTo(8, 14);
      ctx.bezierCurveTo(22, 10, 32, 4, 36, 0);
    } else if (kind === "tank") {
      ctx.moveTo(26, 0);
      ctx.lineTo(10, -12);
      ctx.lineTo(-22, -8);
      ctx.lineTo(-26, 0);
      ctx.lineTo(-18, 12);
      ctx.lineTo(8, 12);
      ctx.closePath();
    } else if (kind === "gunner") {
      ctx.moveTo(24, 0);
      ctx.bezierCurveTo(16, -10, 0, -12, -18, -7);
      ctx.lineTo(-22, 0);
      ctx.lineTo(-16, 9);
      ctx.bezierCurveTo(0, 12, 14, 8, 24, 0);
    } else {
      ctx.moveTo(22, 0);
      ctx.lineTo(6, -8);
      ctx.lineTo(-18, -5);
      ctx.lineTo(-20, 0);
      ctx.lineTo(-14, 7);
      ctx.lineTo(8, 7);
      ctx.closePath();
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.4)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = "rgba(20,10,12,0.55)";
    ctx.beginPath();
    ctx.ellipse(4, -5, 6, 3.2, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(180, 70, 80, 0.7)";
    ctx.beginPath();
    ctx.ellipse(4, -5.6, 3.5, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1a1214";
    ctx.fillRect(-22, -3, 5, 6);
    drawExhaust(-22, 0, 18, 10);

    if (kind === "gunner" || kind === "boss") {
      ctx.fillStyle = "#2a1a1e";
      ctx.fillRect(10, 4, 12, 3);
      ctx.fillRect(10, -7, 12, 3);
    }
    ctx.restore();
  }

  function drawEnemy(e) {
    ctx.save();
    ctx.translate(e.x, e.y);
    drawEnemyCraft(e.kind, e.r, e.color);
    ctx.restore();
    const ratio = clamp(e.hp / e.max, 0, 1);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(e.x - e.r, e.y - e.r - 10, e.r * 2, 3);
    ctx.fillStyle = e.color;
    ctx.fillRect(e.x - e.r, e.y - e.r - 10, e.r * 2 * ratio, 3);
  }

  function drawBomb(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.atan2(b.vy, b.vx) || 0.12);
    const g = ctx.createLinearGradient(0, -7, 0, 7);
    g.addColorStop(0, "#d8b45a");
    g.addColorStop(0.5, "#8a6a22");
    g.addColorStop(1, "#3d2e10");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.quadraticCurveTo(8, -6, 0, -6);
    ctx.lineTo(-10, -5);
    ctx.lineTo(-10, 5);
    ctx.lineTo(0, 6);
    ctx.quadraticCurveTo(8, 6, 12, 0);
    ctx.fill();
    ctx.fillStyle = "#2a2416";
    ctx.beginPath();
    ctx.moveTo(-10, -5);
    ctx.lineTo(-16, -8);
    ctx.lineTo(-13, 0);
    ctx.lineTo(-16, 8);
    ctx.lineTo(-10, 5);
    ctx.fill();
    ctx.fillStyle = "#6b1c1c";
    ctx.fillRect(-2, -6, 3, 12);
    const armed = b.arm <= 0 && b.traveled >= b.minTravel;
    ctx.strokeStyle = armed ? "rgba(255,80,60,0.8)" : "rgba(92,225,255,0.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, armed ? 11 : 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawOgiva(o) {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(Math.atan2(o.vy, o.vx));
    drawExhaust(-14, 0, 22, 10);
    const g = ctx.createLinearGradient(0, -6, 0, 6);
    g.addColorStop(0, "#f0c2a0");
    g.addColorStop(0.4, "#c45a28");
    g.addColorStop(1, "#4a1c10");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.quadraticCurveTo(12, -5, 2, -5);
    ctx.lineTo(-12, -4);
    ctx.lineTo(-12, 4);
    ctx.lineTo(2, 5);
    ctx.quadraticCurveTo(12, 5, 20, 0);
    ctx.fill();
    ctx.fillStyle = "#2a140e";
    ctx.beginPath();
    ctx.moveTo(-12, -4);
    ctx.lineTo(-18, -7);
    ctx.lineTo(-14, 0);
    ctx.lineTo(-18, 7);
    ctx.lineTo(-12, 4);
    ctx.fill();
    ctx.fillStyle = "#eee8e0";
    ctx.font = "700 6px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Vi", 2, 0);
    ctx.restore();
  }

  function drawHpBar(x, y, w, hp, max) {
    if (hp >= max) return;
    const ratio = clamp(hp / max, 0, 1);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(x - w / 2, y, w, 3);
    ctx.fillStyle = ratio > 0.4 ? "#cfd6df" : "#ff4d6d";
    ctx.fillRect(x - w / 2, y, w * ratio, 3);
  }

  function drawAsteroid(a) {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(a.rot);
    ctx.fillStyle = a.flash > 0 ? "#e8eef4" : a.color;
    ctx.beginPath();
    const n = 7;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n;
      const rr = a.r * (0.72 + ((i * 17) % 5) * 0.06);
      const px = Math.cos(ang) * rr;
      const py = Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.ellipse(-a.r * 0.2, -a.r * 0.25, a.r * 0.35, a.r * 0.2, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawHpBar(a.x, a.y - a.r - 6, a.r * 2, a.hp, a.max);
  }

  function drawSatellite(s) {
    const y = s.y + Math.sin(s.phase) * 8;
    ctx.save();
    ctx.translate(s.x, y);
    ctx.fillStyle = s.flash > 0 ? "#ffffff" : "#c5ccd6";
    ctx.fillRect(-5, -4, 10, 8);
    ctx.fillStyle = "#3a6ea8";
    ctx.fillRect(-18, -3, 12, 6);
    ctx.fillRect(6, -3, 12, 6);
    ctx.fillStyle = "#7ad7ff";
    ctx.fillRect(-2, -2, 4, 4);
    ctx.restore();
    drawHpBar(s.x, y - 14, 28, s.hp, s.max);
  }

  function drawStation(st) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.translate(st.x, st.y);
    ctx.fillStyle = st.flash > 0 ? "#6a7380" : "#2a3340";
    ctx.fillRect(-st.w * 0.5, -10, st.w, 20);
    ctx.fillRect(-st.w * 0.15, -28, 18, 18);
    ctx.fillRect(st.w * 0.2, -8, 8, 36);
    ctx.strokeStyle = "rgba(92,225,255,0.25)";
    ctx.strokeRect(-st.w * 0.5, -10, st.w, 20);
    ctx.restore();
    ctx.globalAlpha = 1;
    drawHpBar(st.x, st.y - 36, st.w * 0.7, st.hp, st.max);
  }

  function draw() {
    const theme = levelTheme(level);
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, theme.sky0);
    sky.addColorStop(0.55, theme.sky1);
    sky.addColorStop(1, "#12101a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    const [pr, pg, pb] = theme.planet;
    const planet = ctx.createRadialGradient(W * 0.82, H * 0.2, 12, W * 0.82, H * 0.2, 170);
    planet.addColorStop(0, "rgba(" + pr + "," + pg + "," + pb + ",0.32)");
    planet.addColorStop(0.55, "rgba(" + pr + "," + pg + "," + pb + ",0.1)");
    planet.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = planet;
    ctx.beginPath();
    ctx.arc(W * 0.82, H * 0.2, 170, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    if (shake > 0.4) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

    ctx.fillStyle = "#cfd6ff";
    for (const s of stars) {
      const x = ((s.x - starScroll * s.z) % W + W) % W;
      const y = (s.y % H + H) % H;
      ctx.globalAlpha = 0.22 + s.z * 0.4;
      ctx.fillRect(x, y, s.s, s.s);
    }
    ctx.globalAlpha = 1;

    for (const n of nebulae) {
      const g = ctx.createRadialGradient(n.x, n.y, 8, n.x, n.y, n.r);
      g.addColorStop(0, "rgba(" + n.rgb[0] + "," + n.rgb[1] + "," + n.rgb[2] + ",0.16)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const st of stations) drawStation(st);
    for (const a of asteroids) drawAsteroid(a);
    for (const s of satellites) drawSatellite(s);

    ctx.strokeStyle = "rgba(220,230,255,0.18)";
    ctx.lineWidth = 1;
    for (const d of dust) {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.l, d.y);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(200,210,220,0.35)";
    for (const d of debris) {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);
      ctx.fillRect(-d.w / 2, -d.h / 2, d.w, d.h);
      ctx.restore();
    }

    const glow = ctx.createRadialGradient(ship.x, ship.y, 20, ship.x + 80, ship.y, 280);
    glow.addColorStop(0, "rgba(" + theme.neb[0] + "," + theme.neb[1] + "," + theme.neb[2] + ",0.1)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    for (const p of particles) {
      ctx.globalAlpha = p.life / p.max;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const b of blasts) {
      ctx.strokeStyle = b.color;
      ctx.globalAlpha = clamp(b.life / 0.35, 0, 1) * 0.8;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = b.color;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (const s of shots) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(Math.atan2(s.vy, s.vx));
      const tracer = ctx.createLinearGradient(-14, 0, 10, 0);
      tracer.addColorStop(0, "rgba(92,225,255,0)");
      tracer.addColorStop(0.45, "rgba(180,245,255,0.9)");
      tracer.addColorStop(1, "#ffffff");
      ctx.fillStyle = tracer;
      ctx.fillRect(-14, -1.4, 24, 2.8);
      ctx.restore();
    }

    for (const b of bombs) drawBomb(b);
    for (const o of warheads) drawOgiva(o);

    for (const s of eShots) {
      ctx.fillStyle = s.color || "#ff4d6d";
      ctx.beginPath();
      ctx.arc(s.x, s.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,220,220,0.8)";
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const p of pickups) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.kind === "bomb" ? "#c9a227" : p.kind === "ogiva" ? "#c45a28" : p.kind === "shield" ? "#2a8a9e" : "#3aa3c9";
      ctx.beginPath();
      ctx.rect(-7, -5, 14, 10);
      ctx.fill();
      ctx.strokeStyle = "#e8eaf0";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#f4f6fa";
      ctx.font = "700 8px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.kind === "bomb" ? "B" : p.kind === "ogiva" ? "O" : p.kind === "shield" ? "E" : "+", 0, 0);
      ctx.restore();
    }

    for (const e of enemies) drawEnemy(e);
    if (state === "play" || state === "pause" || state === "over") drawShip();
    else if (state === "menu") {
      const ox = ship.x;
      const oy = ship.y;
      ship.x = W * 0.3;
      ship.y = H * 0.58;
      drawShip();
      ship.x = ox;
      ship.y = oy;
    }

    ctx.font = "12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    for (const f of floats) {
      ctx.globalAlpha = f.life / 0.8;
      ctx.fillStyle = "#fff";
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
    // No telemóvel o joystick ocupa este canto: o nome do setor só aparece no computador.
    if ((state === "play" || state === "pause") && !isTouch) {
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(232,234,244,0.45)";
      ctx.font = "600 12px Segoe UI, sans-serif";
      ctx.fillText(levelName(level), 22, H - 18);
    }
    ctx.restore();
  }

  function loop(now) {
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    if (state === "play") {
      maybeSpawn(dt);
      updateShip(dt);
      updateProjectiles(dt);
      updateEnemies(dt);
      updatePickups(dt);
      tickNave(dt);
    }
    updateFx(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function resetPad() {
    pad.ax = 0;
    pad.ay = 0;
    pad.fire = false;
    pad.id = null;
    if (el.knob) el.knob.style.transform = "translate(-50%, -50%)";
    if (el.btnFire) el.btnFire.classList.remove("hold");
  }

  function moveStick(e) {
    const rect = el.stick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const max = rect.width * 0.32;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    if (d > max) {
      dx = (dx / d) * max;
      dy = (dy / d) * max;
    }
    el.knob.style.transform = "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px))";
    const nx = dx / max;
    const ny = dy / max;
    const dead = 0.16;
    pad.ax = Math.abs(nx) < dead ? 0 : nx;
    pad.ay = Math.abs(ny) < dead ? 0 : ny;
  }

  el.stick.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    el.stick.setPointerCapture(e.pointerId);
    pad.id = e.pointerId;
    moveStick(e);
  });
  el.stick.addEventListener("pointermove", (e) => {
    if (pad.id !== e.pointerId) return;
    e.preventDefault();
    moveStick(e);
  });
  function endStick(e) {
    if (pad.id !== null && e.pointerId !== pad.id) return;
    pad.id = null;
    pad.ax = 0;
    pad.ay = 0;
    el.knob.style.transform = "translate(-50%, -50%)";
  }
  el.stick.addEventListener("pointerup", endStick);
  el.stick.addEventListener("pointercancel", endStick);

  el.btnFire.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    pad.fire = true;
    el.btnFire.classList.add("hold");
    el.btnFire.setPointerCapture(e.pointerId);
  });
  function endFire() {
    pad.fire = false;
    el.btnFire.classList.remove("hold");
  }
  el.btnFire.addEventListener("pointerup", endFire);
  el.btnFire.addEventListener("pointercancel", endFire);

  document.getElementById("btn-bomb").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    launchBomb();
  });
  document.getElementById("btn-ogiva").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    launchOgiva();
  });
  document.getElementById("btn-shield").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    activateShield();
  });
  document.getElementById("btn-pause-touch").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (state === "play") {
      persistRun();
      state = "pause";
      show("pause");
      resetPad();
    }
  });

  document.addEventListener("touchmove", (e) => {
    if (!e.target.closest(".overlay")) e.preventDefault();
  }, { passive: false });

  canvas.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });

  function unlockAudio() {
    ensureAudio();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }
  window.addEventListener("pointerdown", unlockAudio);

  window.addEventListener("resize", resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resize);
    window.visualViewport.addEventListener("scroll", resize);
  }
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "ArrowDown" || e.code === "ArrowLeft" || e.code === "ArrowRight") e.preventDefault();
    keys.add(e.code);
    if (e.repeat) return;
    if (e.code === "KeyB") launchBomb();
    if (e.code === "KeyO") launchOgiva();
    if (e.code === "KeyE") activateShield();
    if (e.code === "Escape") {
      if (state === "play") {
        persistRun();
        state = "pause";
        show("pause");
      } else if (state === "pause") {
        state = "play";
        show("play");
      }
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => {
    keys.clear();
    resetPad();
    Conta.save();
  });
  window.addEventListener("pagehide", () => Conta.save());

  // Bloqueio: código dos pais e voltar ao menu.
  document.getElementById("btn-lock-back").addEventListener("click", () => {
    state = "menu";
    refreshMenu();
    show("menu");
  });
  document.getElementById("btn-lock-pin").addEventListener("click", () => {
    const msg = document.getElementById("pin-msg");
    if (!Conta.rules().hasPin) {
      msg.textContent = "Um adulto tem de criar o código no ecrã inicial, em Gerir jogadores → Regras da nave.";
      msg.hidden = false;
      return;
    }
    document.getElementById("pin-form").hidden = false;
    document.getElementById("pin-input").value = "";
    document.getElementById("pin-input").focus();
  });
  document.getElementById("pin-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("pin-msg");
    if (Conta.unlockToday(currentPlayer(), document.getElementById("pin-input").value)) {
      document.getElementById("pin-form").hidden = true;
      state = "menu";
      refreshMenu();
      show("menu");
      toast("Nave desbloqueada até ao fim do dia");
    } else {
      msg.textContent = "Código errado.";
      msg.hidden = false;
      document.getElementById("pin-input").value = "";
    }
  });

  document.getElementById("btn-continue").addEventListener("click", continueGame);
  document.getElementById("btn-perks").addEventListener("click", () => {
    renderPerks();
    show("perks");
  });
  document.getElementById("btn-perks-back").addEventListener("click", () => show("menu"));
  // Os jogadores criam-se e trocam-se no ecrã inicial.
  document.getElementById("btn-player").addEventListener("click", () => {
    location.href = HOME + "#jogadores";
  });
  document.getElementById("btn-resume").addEventListener("click", () => {
    if (!canFly()) return;
    persistRun();
    state = "play";
    show("play");
  });
  document.getElementById("btn-quit").addEventListener("click", () => {
    persistRun();
    state = "menu";
    refreshMenu();
    show("menu");
  });
  document.getElementById("btn-next").addEventListener("click", () => {
    if (!canFly()) return;
    startNextLevel();
    persistRun();
  });
  document.getElementById("btn-retry").addEventListener("click", startGame);
  document.getElementById("btn-menu").addEventListener("click", () => {
    state = "menu";
    refreshMenu();
    show("menu");
  });

  resize();
  seedStars();
  seedScenery();
  refreshMenu();
  show("menu");
  requestAnimationFrame(loop);
})();
