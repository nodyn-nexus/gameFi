(() => {
  "use strict";

  const Conta = window.Conta;
  const HOME = "../index.html";
  if (!Conta.require(HOME)) return;
  const CARD_VER = "3";

  const OLIMPUS_GODS = [
    {
      id: "zeus",
      name: "Zeus",
      hp: 330,
      title: "Rei do Olimpo",
      lore: "O céu espera por quem sabe juntar as forças certas. Cada soma é um raio que acende o trono.",
      power: "Raio",
      powerDesc: "Apaga uma resposta errada.",
      powerKind: "hide1",
      line: "Junta os números. O raio segue a conta certa.",
      color: "#f4d35e",
      color2: "#8a5a12",
    },
    {
      id: "athena",
      name: "Atena",
      hp: 310,
      title: "Deusa da sabedoria",
      lore: "Não adivinhes. Olha para os dois números e vê o caminho até ao total.",
      power: "Conselho",
      powerDesc: "Mostra uma pista da soma.",
      powerKind: "hint",
      line: "Pensa com calma. A sabedoria mora na soma.",
      color: "#9ecbff",
      color2: "#2b4d7a",
    },
    {
      id: "poseidon",
      name: "Poseidon",
      hp: 320,
      title: "Senhor do mar",
      lore: "As ondas somam-se umas às outras até formarem uma maré. Tu também podes.",
      power: "Maré",
      powerDesc: "Recupera um coração.",
      powerKind: "heal",
      line: "Duas ondas juntas. Qual é a maré?",
      color: "#3ec6c9",
      color2: "#164e63",
    },
    {
      id: "apolo",
      name: "Apolo",
      hp: 310,
      title: "Luz e música",
      lore: "Cada nota certa ilumina o templo. As somas são a tua lira.",
      power: "Luz",
      powerDesc: "Diz se a resposta é um número grande ou pequeno.",
      powerKind: "clue",
      line: "A luz gosta de contas limpas.",
      color: "#ffe08a",
      color2: "#b45309",
    },
    {
      id: "artemis",
      name: "Ártemis",
      hp: 300,
      title: "Caçadora da lua",
      lore: "Aponta com precisão. Um alvo. Uma soma. Sem pressa a mais.",
      power: "Foco",
      powerDesc: "Esconde duas respostas erradas.",
      powerKind: "hide2",
      line: "Mira no número certo.",
      color: "#d4d4d8",
      color2: "#3f3f46",
    },
    {
      id: "hermes",
      name: "Hermes",
      hp: 280,
      title: "Mensageiro alado",
      lore: "A velocidade vem depois da certeza. Primeiro acerta. Depois voa.",
      power: "Asas",
      powerDesc: "A próxima resposta certa vale estrela extra.",
      powerKind: "bonus",
      line: "Rápido, mas certo.",
      color: "#86efac",
      color2: "#166534",
    },
    {
      id: "demeter",
      name: "Deméter",
      hp: 300,
      title: "Colheita",
      lore: "Sementes mais sementes dão o campo. Assim crescem os números.",
      power: "Colheita",
      powerDesc: "Recupera um coração.",
      powerKind: "heal",
      line: "Planta os dois números. Qual é a colheita?",
      color: "#bbf7d0",
      color2: "#3f6212",
    },
    {
      id: "hefesto",
      name: "Hefesto",
      hp: 320,
      title: "Ferreiro",
      lore: "No fogo da forja, duas peças tornam-se uma. Essa é a soma.",
      power: "Forja",
      powerDesc: "Mostra o resultado por dois segundos.",
      powerKind: "flash",
      line: "Forja o total.",
      color: "#fb923c",
      color2: "#7c2d12",
    },
  ];

  const MAYA_GODS = [
    {
      id: "itzamna",
      name: "Itzamná",
      hp: 330,
      title: "Senhor do céu e da escrita",
      skill: "Vogais",
      lore: "No céu brilham as cinco vogais: A, E, I, O, U. Começa por elas.",
      power: "Glifo",
      powerDesc: "Mostra a palavra certa.",
      powerKind: "hint",
      line: "Procura a vogal. A, E, I, O ou U.",
      color: "#f4e4c1",
      color2: "#5c4a1a",
    },
    {
      id: "ixchel",
      name: "Ixchel",
      hp: 310,
      title: "Lua e tecelã",
      skill: "Ditongos",
      lore: "A lua junta duas vogais no mesmo som: AI, AU, EI, OU, ÃO.",
      power: "Tear",
      powerDesc: "Recupera um coração.",
      powerKind: "heal",
      line: "Duas vogais no mesmo som. Qual é o ditongo?",
      color: "#c4d4f0",
      color2: "#2b3d6a",
    },
    {
      id: "kukulkan",
      name: "Kukulkán",
      hp: 320,
      title: "Vento emplumado",
      skill: "Sílabas T P L",
      lore: "Com T, P e L o vento faz sílabas: PA, TA, LA, PE, TE, LI…",
      power: "Vento",
      powerDesc: "Apaga uma resposta errada.",
      powerKind: "hide1",
      line: "Ouve a sílaba: PA, TA, LA, PE, PI, LU…",
      color: "#86efac",
      color2: "#14532d",
    },
    {
      id: "chaac",
      name: "Chaac",
      hp: 320,
      title: "Chuva da selva",
      skill: "Palavras",
      lore: "A chuva junta as letras que já sabes: vogais, T, P e L.",
      power: "Chuva",
      powerDesc: "Recupera um coração.",
      powerKind: "heal",
      line: "Que letra falta? Só vogais, T, P ou L.",
      color: "#5eead4",
      color2: "#115e59",
    },
    {
      id: "kinich",
      name: "Kinich Ahau",
      hp: 310,
      title: "Sol da palavra",
      skill: "Contar sílabas",
      lore: "O sol conta as sílabas: um batimento, dois, três. Ouve o ritmo.",
      power: "Sol",
      powerDesc: "Dá uma pista da resposta.",
      powerKind: "clue",
      line: "Bate as sílabas com o sol.",
      color: "#fde68a",
      color2: "#b45309",
    },
    {
      id: "yumkaax",
      name: "Yum Kaax",
      hp: 300,
      title: "Milho e floresta",
      skill: "Ouve o som",
      lore: "Ouve o som. Ainda não precisas de ler. Toca na figura certa.",
      power: "Milho",
      powerDesc: "A próxima certa vale estrela extra.",
      powerKind: "bonus",
      line: "Ouve o som e toca na figura.",
      color: "#bbf7d0",
      color2: "#3f6212",
    },
    {
      id: "ahmuzen",
      name: "Ah Muzen Cab",
      hp: 280,
      title: "Mel e mensagens",
      skill: "Pares",
      lore: "As famílias de palavras: pato e pata, tio e tia. O mel une os pares.",
      power: "Mel",
      powerDesc: "Esconde duas respostas erradas.",
      powerKind: "hide2",
      line: "Encontra o par da palavra.",
      color: "#fcd34d",
      color2: "#92400e",
    },
    {
      id: "ixmucane",
      name: "Ixmucane",
      hp: 330,
      title: "Avó do mundo",
      skill: "Sentido",
      lore: "A avó ensina o sentido com as palavras que já sabes: pato, pão, lua, pai.",
      power: "Saber",
      powerDesc: "Mostra a resposta por dois segundos.",
      powerKind: "flash",
      line: "Pensa no sentido da palavra.",
      color: "#f5d0c5",
      color2: "#7c2d12",
    },
  ];

  const MATH_TRAILS = [
    {
      id: "first",
      name: "Escola do Olimpo",
      op: "school",
      symbol: "1.º",
      label: "1.º ano",
      hint: "Segue o livro do 1.º ano. Ouve, conta e toca na resposta.",
      ok: "Está certo.",
    },
    {
      id: "olympus",
      name: "Olimpo",
      op: "add",
      symbol: "+",
      label: "Somas",
      hint: "Junta os números. Liberta cada templo com contas certas.",
      ok: "A soma está certa.",
    },
    {
      id: "sea",
      name: "Mar de Poseidon",
      op: "sub",
      symbol: "−",
      label: "Subtrações",
      hint: "As ondas levam uma parte. O que resta é a resposta.",
      ok: "A subtração está certa.",
    },
    {
      id: "forge",
      name: "Forja de Hefesto",
      op: "mul",
      symbol: "×",
      label: "Multiplicações",
      hint: "Grupos iguais. Quantos ficam no total?",
      ok: "A multiplicação está certa.",
    },
    {
      id: "garden",
      name: "Jardim de Deméter",
      op: "div",
      symbol: "÷",
      label: "Divisões",
      hint: "Parte em grupos iguais. Cada um fica com quantos?",
      ok: "A divisão está certa.",
    },
  ];

  // Trilhos de palavras: um por unidade do livro, 8 templos cada.
  const WORD_TRAILS = window.Palavras.TRAILS.map((t) => ({
    id: t.id,
    name: t.name,
    op: "words",
    symbol: t.symbol,
    label: t.label,
    hint: t.hint,
    ok: "A palavra está certa.",
  }));

  const CHAPTERS = [
    {
      id: "numbers",
      name: "Números",
      kicker: "Olimpo",
      tag: "1.º ano: contar, somar e subtrair até 100.",
      hint: "Começa pela Escola do Olimpo. Em cada trilho, os templos abrem um a um.",
      dexName: "Olimpo",
      dexHint: "Zeus, Atena, Poseidon, Apolo, Ártemis, Hermes, Deméter e Hefesto. Dourada = templo perfeito.",
      mapScene: "img/olympus-path.jpg?v=2",
      mapAlt: "Caminho de templos no Olimpo.",
      gods: OLIMPUS_GODS,
      trails: MATH_TRAILS,
    },
    {
      id: "words",
      name: "Palavras",
      kicker: "PT-PT · 1.º ano",
      tag: "Pelo livro do 1.º ano: vogais, ditongos e todas as letras.",
      hint: "Os trilhos seguem a ordem do livro. Em cada trilho, os templos abrem um a um.",
      dexName: "Selva Maia",
      dexHint: "Itzamná, Ixchel, Kukulkán, Chaac, Kinich Ahau, Yum Kaax, Ah Muzen Cab e Ixmucane. Dourada = templo perfeito.",
      mapScene: "img/maya-jungle.jpg?v=1",
      mapAlt: "Pirâmide na selva maia.",
      gods: MAYA_GODS,
      trails: WORD_TRAILS,
    },
  ];

  const screens = {
    menu: document.getElementById("screen-menu"),
    chapters: document.getElementById("screen-chapters"),
    trails: document.getElementById("screen-trails"),
    map: document.getElementById("screen-map"),
    play: document.getElementById("screen-play"),
    clear: document.getElementById("screen-clear"),
    dex: document.getElementById("screen-dex"),
    card: document.getElementById("screen-card"),
  };

  let save = currentSave();
  let run = null;
  let dexBack = "menu";
  let activeChapter = CHAPTERS[0];
  let activeTrail = activeChapter.trails[0];
  let dexAlbum = CHAPTERS[0];

  function emptySave() {
    const trails = { first: 1, olympus: 1, sea: 1, forge: 1, garden: 1 };
    window.Palavras.TRAILS.forEach((t) => { trails[t.id] = 1; });
    return { stars: 0, cards: {}, trails };
  }

  function ensureSave(s) {
    const base = emptySave();
    if (!s || typeof s !== "object") return base;
    const trails = Object.assign({}, base.trails, s.trails || {});
    Object.keys(base.trails).forEach((id) => {
      if (!(trails[id] > 0)) trails[id] = 1;
    });
    return { stars: s.stars || 0, cards: s.cards || {}, trails };
  }

  // Os dados do Plus ficam na conta partilhada, em p.plus.
  function currentSave() {
    const p = Conta.current();
    if (!p) return emptySave();
    p.plus = ensureSave(p.plus);
    return p.plus;
  }

  function persist() {
    const p = Conta.current();
    if (p) p.plus = save;
    Conta.save();
  }

  function currentPlayer() {
    return Conta.current();
  }

  function refreshWho() {
    const p = currentPlayer();
    const who = document.getElementById("who");
    who.innerHTML = "";
    who.appendChild(Conta.chip(p));
    document.getElementById("stars").textContent = "⭐ " + (save.stars || 0);
  }

  function show(name) {
    Object.keys(screens).forEach((k) => {
      screens[k].hidden = k !== name;
    });
    window.scrollTo(0, 0);
  }

  function allGods() {
    return CHAPTERS.flatMap((ch) => ch.gods);
  }

  function findGod(id) {
    return allGods().find((g) => g.id === id);
  }

  function cardArt(id) {
    return "img/cards/" + id + ".jpg?v=" + CARD_VER;
  }

  function setMayaTheme(on) {
    ["chapters", "trails", "map", "play", "dex", "card", "clear"].forEach((key) => {
      if (screens[key]) screens[key].classList.toggle("maya", !!on);
    });
  }

  function applyChapterTheme() {
    setMayaTheme(activeChapter.id === "words");
    const scene = document.getElementById("map-scene");
    scene.src = activeChapter.mapScene;
    scene.alt = activeChapter.mapAlt;
  }

  function ownedCount(gods) {
    return gods.filter((g) => cardRank(g.id)).length;
  }

  function cardRank(id) {
    return save.cards[id] || null;
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function rollNumbers(op, level) {
    let a = 1;
    let b = 1;
    let kind = "normal";
    if (op === "add") {
      if (level <= 2) {
        a = randInt(1, 9);
        b = randInt(1, Math.max(1, 10 - a));
      } else if (level <= 4) {
        a = randInt(1, 10);
        b = randInt(1, 10);
      } else if (level === 5) {
        kind = "missing";
        a = randInt(1, 9);
        b = randInt(1, 9);
      } else if (level === 6) {
        a = randInt(1, 10);
        b = a;
      } else if (level === 7) {
        a = randInt(10, 20);
        b = randInt(1, 9);
      } else {
        a = randInt(10, 25);
        b = randInt(10, 20);
      }
      return { a, b, kind, result: a + b, correct: kind === "missing" ? b : a + b };
    }
    if (op === "sub") {
      if (level <= 2) {
        a = randInt(5, 10);
        b = randInt(1, a - 1);
      } else if (level <= 4) {
        a = randInt(10, 20);
        b = randInt(1, a - 1);
      } else if (level === 5) {
        kind = "missing";
        a = randInt(8, 18);
        b = randInt(1, a - 1);
      } else if (level === 6) {
        a = randInt(10, 20);
        b = Math.max(1, Math.floor(a / 2));
      } else {
        a = randInt(20, 40);
        b = randInt(4, Math.min(19, a - 1));
      }
      return { a, b, kind, result: a - b, correct: kind === "missing" ? b : a - b };
    }
    if (op === "mul") {
      if (level <= 2) {
        a = randInt(1, 5);
        b = randInt(1, 5);
      } else if (level <= 4) {
        a = randInt(2, 6);
        b = randInt(2, 6);
      } else if (level === 5) {
        kind = "missing";
        a = randInt(2, 6);
        b = randInt(2, 6);
      } else if (level === 6) {
        a = randInt(2, 10);
        b = a;
      } else {
        a = randInt(3, 10);
        b = randInt(3, 10);
      }
      return { a, b, kind, result: a * b, correct: kind === "missing" ? b : a * b };
    }
    if (level <= 2) {
      b = randInt(2, 5);
      a = b * randInt(1, 5);
    } else if (level <= 4) {
      b = randInt(2, 6);
      a = b * randInt(2, 6);
    } else if (level === 5) {
      kind = "missing";
      b = randInt(2, 6);
      a = b * randInt(2, 6);
    } else if (level === 6) {
      b = randInt(2, 8);
      a = b * b;
    } else {
      b = randInt(2, 10);
      a = b * randInt(2, 10);
    }
    const q = a / b;
    return { a, b, kind, result: q, correct: kind === "missing" ? b : q };
  }

  function makeProblem(op, level, used) {
    let rolled = rollNumbers(op, level);
    let key = op + ":" + rolled.kind + ":" + rolled.a + ":" + rolled.b;
    for (let t = 0; t < 25 && used.has(key); t++) {
      rolled = rollNumbers(op, level);
      key = op + ":" + rolled.kind + ":" + rolled.a + ":" + rolled.b;
    }
    used.add(key);
    const opts = new Set([rolled.correct]);
    let guard = 0;
    while (opts.size < 4 && guard < 50) {
      guard += 1;
      const n = rolled.correct + randInt(-8, 8);
      if (n >= 0 && n !== rolled.correct) opts.add(n);
    }
    let k = 1;
    while (opts.size < 4) {
      if (!opts.has(rolled.correct + k)) opts.add(rolled.correct + k);
      else if (rolled.correct - k >= 0 && !opts.has(rolled.correct - k)) opts.add(rolled.correct - k);
      k += 1;
    }
    return {
      op,
      a: rolled.a,
      b: rolled.b,
      kind: rolled.kind,
      result: rolled.result,
      correct: rolled.correct,
      choices: shuffle(Array.from(opts)),
    };
  }

  let speakVoice = null;

  // Escolhe a voz: primeiro português de Portugal (as boas primeiro),
  // só depois outra voz em português.
  const PT_PT_NAMES = /joana|catarina|helia|hélia|duarte|raquel|fernanda|cristiano|ines|inês/i;

  function voiceScore(v) {
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    let score = 0;
    if (lang === "pt-pt") score += 100;
    else if (lang.startsWith("pt")) score += 10;
    else return -1;
    if (PT_PT_NAMES.test(v.name)) score += 20;
    if (/enhanced|premium|natural|neural|melhorad/i.test(v.name)) score += 15;
    if (/brasil|brazil|luciana|felipe|francisca|antonio|pt-br/i.test(v.name + " " + v.lang)) score -= 50;
    if (v.localService) score += 2;
    return score;
  }

  function loadVoices() {
    if (!window.speechSynthesis) return;
    const voices = speechSynthesis.getVoices();
    let best = null;
    voices.forEach((v) => {
      const sc = voiceScore(v);
      if (sc >= 0 && (!best || sc > voiceScore(best))) best = v;
    });
    speakVoice = best;
  }

  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }

  // O iPhone só deixa falar depois de um toque da criança. No primeiro toque em
  // qualquer sítio dizemos uma frase vazia; a partir daí a voz pode falar sozinha.
  let voiceUnlocked = false;
  function unlockVoice() {
    if (voiceUnlocked || !window.speechSynthesis) return;
    voiceUnlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      speechSynthesis.speak(u);
    } catch (e) { /* sem voz */ }
  }
  ["touchend", "pointerup", "click", "keydown"].forEach((ev) =>
    document.addEventListener(ev, unlockVoice, { capture: true, passive: true }));

  let talkId = 0;
  let lastUtter = null; // guardada para o Safari não a apagar a meio
  function stopTalk() {
    talkId += 1;
    if (!window.speechSynthesis) return;
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  }

  // A voz lê "2 velas" como "dois velas": antes de palavras femininas,
  // os números acabados em 1 ou 2 passam a "uma"/"duas" por extenso.
  const FEM_WORD = /^(bolachas?|dezenas?|estrelas?|flor|flores|joaninhas?|maçãs?|pessoas?|páginas?|unidades?|velas?|cartas?|horas?|vezes|letras?|palavras?|casas?|bolas?|caixas?|crianças?|meninas?|ovelhas?|galinhas?|abelhas?|borboletas?)$/i;
  const TENS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
  function femNumber(n) {
    if (n === 1) return "uma";
    if (n === 2) return "duas";
    if (n > 20 && n < 100 && (n % 10 === 1 || n % 10 === 2)) return TENS[Math.floor(n / 10)] + " e " + femNumber(n % 10);
    return String(n);
  }
  // Resposta de "Quantas velas?" ou "Quantas sílabas?": diz "duas", não "dois".
  function sayAnswer(p, label) {
    const ask = (p.say || "") + " " + (p.prompt || "");
    return label && /^\d+$/.test(label) && /\bQuantas\b/i.test(ask) ? femNumber(Number(label)) : label;
  }

  function sayNumbers(text) {
    return String(text).replace(/\b(\d+) ([A-Za-zÀ-ÿ]+)/g, (m, num, word) =>
      FEM_WORD.test(word) ? femNumber(Number(num)) + " " + word : m);
  }

  function talk(text, done) {
    if (text) text = sayNumbers(text);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (done) done();
    };
    if (!text || !window.speechSynthesis) return finish();
    // "|" separa partes ditas com uma pausa no meio (pergunta | resposta | resposta).
    const parts = String(text).split("|").map((s) => s.trim()).filter(Boolean);
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    stopTalk();
    const id = talkId;
    const speakPart = (i) => {
      if (id !== talkId) return finish();
      const u = new SpeechSynthesisUtterance(parts[i]);
      u.lang = (speakVoice && speakVoice.lang) || "pt-PT";
      if (speakVoice) u.voice = speakVoice;
      // Velocidade e tom normais: abrandar e subir o tom deixava a voz mais artificial.
      u.rate = 0.95;
      u.pitch = 1;
      let partDone = false;
      const next = () => {
        if (partDone) return;
        partDone = true;
        if (i + 1 < parts.length) setTimeout(() => speakPart(i + 1), i === 0 ? 900 : 650);
        else finish();
      };
      u.onend = next;
      u.onerror = next;
      lastUtter = u;
      // O Safari às vezes fica "em pausa" depois de cancelar.
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
      setTimeout(next, Math.min(9000, 1200 + parts[i].length * 75));
    };
    // Falar logo a seguir a cancelar perde a frase no iPhone: espera um pouco.
    if (busy) setTimeout(() => speakPart(0), 120);
    else speakPart(0);
  }

  function sayThen(text, fn) {
    let called = false;
    const go = () => {
      if (called) return;
      called = true;
      fn();
    };
    talk(text, go);
  }

  const LETTER_NAME = {
    A: "á", B: "bê", C: "cê", D: "dê", E: "é", F: "éfe", G: "guê", H: "agá", I: "i", J: "jota",
    K: "capa", L: "éle", M: "éme", N: "éne", O: "ó", P: "pê", Q: "quê", R: "érre", S: "ésse",
    T: "tê", U: "u", V: "vê", W: "dâblio", X: "xis", Y: "ípsilon", Z: "zê", "Ç": "cê de cedilha",
  };

  // Como dizer uma resposta em voz alta. Letras sozinhas dizem-se pelo nome;
  // palavras dizem-se normalmente. Sons soltos (ÃO, AI) e grupos de letras (RR, NH)
  // não se dizem: a voz lê-os mal e soletrar confunde. Aí devolve null.
  function speakLabel(s) {
    const u = String(s).toLocaleUpperCase("pt-PT");
    if (LETTER_NAME[u]) return LETTER_NAME[u];
    if (window.Palavras && window.Palavras.soundSay(s)) return null;
    if (/^[A-ZÇ]{2,3}$/.test(u) && (!/[AEIOU]/.test(u) || u === "QU" || u === "GU")) return null;
    return String(s).toLocaleLowerCase("pt-PT");
  }

  function wordIcon(s) {
    return window.Palavras ? window.Palavras.icon(s) : "";
  }

  function speakMath(p) {
    const ops = { add: "mais", sub: "menos", mul: "vezes", div: "a dividir por" };
    if (p.kind === "missing") return "Qual é o número que falta? " + p.a + " " + ops[p.op] + " quê, igual a " + p.result + "?";
    return "Quanto é " + p.a + " " + (ops[p.op] || "") + " " + p.b + "?";
  }

  // Perguntas de palavras: vêm de palavras.js (livro "Vamos!" – Português – 1.º ano).
  function makeWordProblem(trailId, level, used) {
    const item = window.Palavras.make(trailId, level, used);
    return {
      kind: "words",
      prompt: item.prompt,
      focus: item.focus,
      correct: item.correct,
      choices: shuffle([item.correct].concat(item.wrong)),
      say: item.say,
      readChoices: item.words,
    };
  }

  // ---------- Idade: que níveis e trilhos aparecem ----------
  // As perguntas da Escola do Olimpo estão em escola.js.

  function playerAge() {
    const p = currentPlayer();
    return p && p.age ? p.age : null;
  }

  function schoolLevels() {
    return window.Escola.levelsFor(playerAge());
  }

  // Trilhos que aparecem pela idade: até 5 anos só a Escola;
  // 6 e 7 anos também somas e subtrações; 8 ou mais, todos.
  function visibleTrails(ch) {
    const age = playerAge() || 6;
    // Palavras: até 5 anos só as vogais, os ditongos e as primeiras consoantes;
    // com 6 anos ou mais, o livro todo.
    if (ch.id === "words") return age <= 5 ? ch.trails.slice(0, 2) : ch.trails;
    if (ch.id !== "numbers") return ch.trails;
    return ch.trails.filter((t) => {
      if (t.op === "school") return true;
      if (t.op === "add" || t.op === "sub") return age >= 6;
      return age >= 8;
    });
  }


  function needsReadAnswers(p) {
    return !!(p && p.kind === "words" && p.readChoices);
  }

  function fullQuestionSay(p) {
    if (!p) return "";
    if (p.kind === "school") return p.say;
    if (p.kind !== "words") return speakMath(p);
    if (!needsReadAnswers(p)) return p.say;
    return [p.say].concat(p.choices.map((c) => sayAnswer(p, speakLabel(c))).filter(Boolean)).join(" | ");
  }

  function symbolOf(op) {
    return { add: "+", sub: "−", mul: "×", div: "÷" }[op] || "+";
  }

  function equation(p, withAnswer) {
    const s = symbolOf(p.op);
    if (p.kind === "missing") {
      const right = p.result;
      const missing = withAnswer ? p.b : "?";
      return p.a + " " + s + " " + missing + " = " + right;
    }
    const left = p.a + " " + s + " " + p.b;
    return left + " = " + (withAnswer ? p.correct : "___");
  }

  // Pista da Atena: mostra o caminho, sem dar o resultado.
  function mathHint(p) {
    if (p.kind === "missing") {
      if (p.op === "add") return "Começa no " + p.a + " e conta até chegares ao " + p.result + ".";
      if (p.op === "sub") return "Do " + p.a + " até ao " + p.result + ", quantos tiraste?";
      if (p.op === "mul") return "Quantos grupos de " + p.a + " fazem " + p.result + "?";
      return "Em quantas partes repartes o " + p.a + " para cada uma ter " + p.result + "?";
    }
    if (p.op === "add") {
      const big = Math.max(p.a, p.b);
      const small = Math.min(p.a, p.b);
      return "Começa no " + big + " e conta mais " + small + ".";
    }
    if (p.op === "sub") return "Começa no " + p.a + " e conta " + p.b + " para trás.";
    if (p.op === "mul") return p.b + (p.b === 1 ? " grupo de " : " grupos de ") + p.a + ": " + Array(Math.min(p.b, 6)).fill(p.a).join(" + ") + (p.b > 6 ? " + …" : "") + ".";
    return "Reparte " + p.a + " por " + p.b + " grupos iguais. Quantos ficam em cada um?";
  }

  // ---------- Peças de interface ----------

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function progressBar(done, total) {
    const bar = el("span", "pbar");
    const fill = el("span", "pfill");
    fill.style.width = Math.round((done / total) * 100) + "%";
    bar.appendChild(fill);
    return bar;
  }

  // Carta: com arte se for ganha; em silhueta com "?" se ainda não for.
  function paintCard(box, god, rank) {
    box.className = "card " + (rank === "gold" ? "gold" : rank ? "normal" : "locked");
    box.innerHTML = "";
    const art = el("img", "art");
    art.src = cardArt(god.id);
    art.alt = god.name;
    box.appendChild(art);
    const top = el("div", "tcg-top");
    top.appendChild(el("span", "ex", god.name));
    top.appendChild(el("span", "hp", "HP " + god.hp));
    box.appendChild(top);
    box.appendChild(el("div", "tcg-atk", god.power + " · " + Math.round(god.hp / 2)));
    if (!rank) box.appendChild(el("span", "lock", "?"));
    if (rank === "gold") box.appendChild(el("div", "shine"));
  }

  function enterChapter(ch) {
    activeChapter = ch;
    activeTrail = visibleTrails(ch)[0];
    dexAlbum = ch;
    applyChapterTheme();
    if (visibleTrails(ch).length === 1) {
      renderMap();
      show("map");
      return;
    }
    renderTrails();
    show("trails");
  }

  const CHAPTER_ICON = { numbers: "🔢", words: "🔤" };

  function renderChapters() {
    const box = document.getElementById("chapters");
    box.innerHTML = "";
    CHAPTERS.forEach((ch, i) => {
      const btn = el("button", "chapter " + ch.id);
      btn.type = "button";
      btn.style.animationDelay = i * 0.08 + "s";
      const n = ownedCount(ch.gods);
      const tag = ch.id === "words" && (playerAge() || 6) <= 5 ? "Vogais, ditongos e primeiras consoantes." : ch.tag;
      btn.appendChild(el("span", "ch-ico", CHAPTER_ICON[ch.id] || "⭐"));
      const txt = el("span", "ch-text");
      txt.appendChild(el("span", "ch-kicker", ch.kicker));
      txt.appendChild(el("strong", "ch-name", ch.name));
      txt.appendChild(el("span", "ch-tag", tag));
      const prog = el("span", "ch-prog");
      prog.appendChild(progressBar(n, ch.gods.length));
      prog.appendChild(el("span", "ch-count", "🃏 " + n + "/" + ch.gods.length));
      txt.appendChild(prog);
      btn.appendChild(txt);
      btn.addEventListener("click", () => enterChapter(ch));
      box.appendChild(btn);
    });
  }

  function renderTrails() {
    const box = document.getElementById("trails");
    box.innerHTML = "";
    document.getElementById("trails-title").textContent = activeChapter.name;
    document.getElementById("trails-hint").textContent = activeChapter.hint;
    visibleTrails(activeChapter).forEach((trail, i) => {
      const opened = save.trails[trail.id] || 1;
      const btn = el("button", "trail c" + (i % 6));
      btn.type = "button";
      btn.style.animationDelay = i * 0.05 + "s";
      btn.appendChild(el("span", "t-badge", trail.symbol));
      btn.appendChild(el("strong", "t-name", trail.name));
      btn.appendChild(el("span", "t-label", trail.label));
      btn.appendChild(progressBar(opened - 1, 8));
      btn.appendChild(el("span", "t-step", "Templo " + opened + " de 8"));
      btn.addEventListener("click", () => {
        activeTrail = trail;
        renderMap();
        show("map");
      });
      box.appendChild(btn);
    });
  }

  function templeLabel(i) {
    if (activeTrail.op === "school") return schoolLevels()[i].name;
    if (activeTrail.op === "words") return window.Palavras.templeName(activeTrail.id, i + 1);
    return activeTrail.label;
  }

  // Mapa em caminho: os templos aos ziguezagues, o próximo a brilhar.
  function renderMap() {
    const map = document.getElementById("map");
    map.innerHTML = "";
    applyChapterTheme();
    document.getElementById("map-title").textContent = activeTrail.name;
    document.getElementById("map-hint").textContent = activeTrail.hint;
    const opened = save.trails[activeTrail.id] || 1;
    const POS = ["p0", "p1", "p2", "p1"];
    activeChapter.gods.forEach((god, i) => {
      const level = i + 1;
      const locked = level > opened;
      const rank = cardRank(god.id);
      const stop = el("div", "stop " + POS[i % 4]);
      stop.style.animationDelay = i * 0.05 + "s";
      const btn = el("button", "temple" + (locked ? " locked" : "") + (level === opened ? " next" : "") + (rank === "gold" ? " gold" : ""));
      btn.type = "button";
      btn.disabled = locked;
      btn.setAttribute("aria-label", "Templo " + level + (locked ? ", fechado" : ", " + god.name));
      const face = el("span", "face");
      face.style.backgroundImage = "url('" + cardArt(god.id) + "')";
      btn.appendChild(face);
      btn.appendChild(el("span", "num", String(level)));
      if (locked) btn.appendChild(el("span", "lock", "🔒"));
      else if (rank === "gold") btn.appendChild(el("span", "crown", "👑"));
      btn.addEventListener("click", () => startLevel(level));
      stop.appendChild(btn);
      const lab = el("span", "stop-label");
      lab.appendChild(el("strong", "", locked ? "Templo " + level : god.name));
      lab.appendChild(el("span", "", templeLabel(i)));
      stop.appendChild(lab);
      map.appendChild(stop);
    });
    const next = map.querySelector(".temple.next");
    if (next) setTimeout(() => next.scrollIntoView({ block: "center", behavior: "smooth" }), 120);
  }

  function renderDexTabs() {
    const tabs = document.getElementById("dex-tabs");
    tabs.innerHTML = "";
    CHAPTERS.forEach((ch) => {
      const btn = el("button", dexAlbum.id === ch.id ? "on" : "", (CHAPTER_ICON[ch.id] || "") + " " + ch.dexName);
      btn.type = "button";
      btn.addEventListener("click", () => {
        dexAlbum = ch;
        setMayaTheme(ch.id === "words");
        renderDex();
      });
      tabs.appendChild(btn);
    });
  }

  function renderDex() {
    renderDexTabs();
    setMayaTheme(dexAlbum.id === "words");
    document.getElementById("dex-hint").textContent = "Ganha as cartas nos templos. Dourada = templo sem erros.";
    const grid = document.getElementById("dex-grid");
    grid.innerHTML = "";
    let owned = 0;
    dexAlbum.gods.forEach((god, i) => {
      const rank = cardRank(god.id);
      if (rank) owned += 1;
      const btn = el("button");
      paintCard(btn, god, rank);
      btn.type = "button";
      btn.style.animationDelay = i * 0.04 + "s";
      btn.addEventListener("click", () => openCard(god.id));
      grid.appendChild(btn);
    });
    document.getElementById("dex-count").textContent = "🃏 " + owned + "/" + dexAlbum.gods.length;
  }

  // Texto do bónus que a carta dá na nave do Viali.
  function vialiPerkText(id, rank) {
    const perk = Conta.perk(id);
    if (!perk) return "";
    if (rank === "gold") return "🚀 No Viali (" + perk.name + "): " + perk.gold;
    if (rank) return "🚀 No Viali (" + perk.name + "): " + perk.normal + " Com a carta dourada: " + perk.gold;
    return "🚀 Ganha esta carta e no Viali: " + perk.normal;
  }

  function openCard(id) {
    const god = findGod(id);
    const rank = cardRank(id);
    document.getElementById("card-name").textContent = god.name;
    document.getElementById("card-title").textContent = god.title + (rank === "gold" ? " · ✨ dourada" : rank ? "" : " · ainda por ganhar");
    document.getElementById("card-lore").textContent = god.lore;
    document.getElementById("card-power").textContent = "✨ Poder " + god.power + ": " + god.powerDesc;
    document.getElementById("card-viali").textContent = vialiPerkText(god.id, rank);
    const hero = document.getElementById("card-hero");
    paintCard(hero, god, rank);
    hero.classList.add("card-hero", "pop");
    show("card");
  }

  function setHearts(n) {
    const box = document.getElementById("hearts");
    box.innerHTML = "";
    for (let i = 0; i < 3; i++) box.appendChild(el("span", "heart" + (i < n ? " on" : ""), i < n ? "❤️" : "🤍"));
  }

  function setProgress() {
    const box = document.getElementById("progress");
    box.innerHTML = "";
    for (let i = 0; i < run.total; i++) {
      box.appendChild(el("span", "dot" + (i < run.i ? " done" : i === run.i ? " now" : "")));
    }
    box.appendChild(el("span", "sr", run.i + 1 + "/" + run.total));
  }

  function startLevel(level) {
    const god = activeChapter.gods[level - 1];
    run = {
      chapter: activeChapter,
      trail: activeTrail,
      level,
      god,
      i: 0,
      total: 8,
      hearts: 3,
      correct: 0,
      tries: 0,
      mistakes: 0,
      powerUsed: false,
      bonus: false,
      busy: false,
      used: new Set(),
      problem: null,
    };
    document.getElementById("play-god").textContent = god.name;
    document.getElementById("god-avatar").style.backgroundImage = "url('" + cardArt(god.id) + "')";
    const powerBtn = document.getElementById("btn-power");
    const have = cardRank(god.id);
    powerBtn.hidden = !have;
    powerBtn.disabled = false;
    powerBtn.textContent = have ? "✨ Poder · " + god.power : "";
    document.getElementById("hint-line").hidden = true;
    const spoken = activeTrail.op === "words" || activeTrail.op === "school";
    screens.play.classList.toggle("play-words", spoken);
    document.getElementById("btn-hear").hidden = !spoken;
    if (!spoken) stopTalk();
    show("play");
    nextQuestion();
  }

  function isWordRun() {
    return run && run.trail.op === "words";
  }

  // Trilhos em que a pergunta é lida em voz alta.
  function isSpokenRun() {
    return run && (run.trail.op === "words" || run.trail.op === "school");
  }

  function answerButton(n, word) {
    const b = el("button");
    b.type = "button";
    b.setAttribute("data-choice", String(n));
    const pic = word ? wordIcon(n) : "";
    if (word && pic) {
      b.appendChild(el("span", "pic", pic));
      b.appendChild(el("span", "lab", String(n)));
    } else if (word) {
      b.appendChild(el("span", "lab only", String(n)));
    } else {
      b.textContent = String(n);
    }
    b.addEventListener("click", () => choose(n, b));
    return b;
  }

  function freshCard() {
    window.Fx.play(document.getElementById("problem"), "pop");
    // O botão Ouvir dá um salto a cada pergunta nova, para a criança se lembrar dele.
    if (isSpokenRun()) setTimeout(() => window.Fx.play(document.getElementById("btn-hear"), "bounce"), 350);
  }

  function showSchoolQuestion(p) {
    document.getElementById("god-line").textContent = "Ouve e toca.";
    document.getElementById("prompt").textContent = p.prompt;
    const sum = document.getElementById("sum");
    sum.className = "sum school" + (p.cls ? " " + p.cls : "");
    sum.textContent = "";
    if (p.cls === "count" && p.show.includes(" + ")) {
      // Soma com desenhos: cada parcela no seu bloco, com o "+" no meio.
      sum.classList.add("groups");
      p.show.split(" + ").forEach((part, i) => {
        if (i > 0) sum.appendChild(el("span", "plus-sign", "+"));
        sum.appendChild(el("span", "grp", part));
      });
    } else if (/^\d+ [+−×÷] \d+$/.test(p.show)) sum.textContent = p.show + " = ___";
    else sum.textContent = p.show;
    const box = document.getElementById("answers");
    box.className = "answers" + (p.choices.length === 2 ? " two" : "");
    box.innerHTML = "";
    p.choices.forEach((n) => box.appendChild(answerButton(n, false)));
    freshCard();
    askAloud();
  }

  function nextQuestion() {
    if (run.i >= run.total) return finishLevel();
    run.busy = false;
    run.tries = 0;
    run.problem = run.trail.op === "school"
      ? window.Escola.make(schoolLevels()[run.level - 1].key, run.used)
      : isWordRun() ? makeWordProblem(run.trail.id, run.level, run.used) : makeProblem(run.trail.op, run.level, run.used);
    const p = run.problem;
    const word = p.kind === "words";
    setProgress();
    setHearts(run.hearts);
    document.getElementById("hint-line").hidden = true;
    if (p.kind === "school") return showSchoolQuestion(p);
    document.getElementById("god-line").textContent = word ? "Ouve e toca." : opLine(run.trail.op, run.god);
    document.getElementById("prompt").textContent = word
      ? p.prompt
      : p.kind === "missing" ? "Qual é o número que falta?" : "Quanto é?";
    const sum = document.getElementById("sum");
    const icon = word ? wordIcon(p.focus) : "";
    const listen = word && p.focus === "🔊";
    sum.className = "sum";
    sum.textContent = "";
    if (!word) sum.textContent = equation(p, false);
    else if (icon) {
      // Palavra com desenho: mostra o desenho e a palavra por baixo.
      sum.appendChild(el("span", "fpic", icon));
      sum.appendChild(el("span", "fword", p.focus));
    } else sum.textContent = p.focus;
    sum.classList.toggle("word", word);
    sum.classList.toggle("pic", listen);
    sum.classList.toggle("long", word && !icon && !listen && String(p.focus).length > 7);
    const box = document.getElementById("answers");
    box.className = "answers" + (word ? " words" : "");
    box.innerHTML = "";
    p.choices.forEach((n) => box.appendChild(answerButton(n, word)));
    freshCard();
    askAloud();
  }

  // A frase do deus tem de bater com a conta: o Zeus não diz "junta" numa subtração.
  const OP_LINE = {
    sub: "Tira e vê quantos ficam.",
    mul: "Grupos iguais. Quantos são ao todo?",
    div: "Reparte em partes iguais.",
  };

  function opLine(op, god) {
    return OP_LINE[op] || god.line;
  }

  const PRAISE = ["Boa!", "Certo!", "Muito bem!", "Isso!", "Fantástico!", "Brilhante!"];

  function choose(n, btn) {
    if (!run || run.busy) return;
    run.busy = true;
    const p = run.problem;
    const buttons = Array.from(document.getElementById("answers").children);
    buttons.forEach((b) => { b.disabled = true; });
    if (String(n) === String(p.correct)) {
      btn.classList.add("ok");
      window.Fx.play(btn, "pop");
      if (run.tries === 0) run.correct += 1;
      const praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      const okTalk = run.bonus ? praise + " Estrela extra!" : praise;
      if (run.bonus) {
        save.stars += 1;
        run.bonus = false;
      }
      document.getElementById("god-line").textContent = "⭐ " + okTalk;
      save.stars += 1;
      persist();
      afterChoice(okTalk, () => {
        run.i += 1;
        nextQuestion();
      });
    } else if (run.tries === 0) {
      // Primeira resposta errada: não perde coração, pode tentar mais uma vez.
      run.tries = 1;
      run.mistakes += 1;
      btn.classList.add("bad");
      window.Fx.play(btn, "shake");
      const again = "Quase! Tenta outra vez.";
      document.getElementById("god-line").textContent = again;
      if (isSpokenRun()) talk(again);
      buttons.forEach((b) => { if (b !== btn) b.disabled = false; });
      run.busy = false;
    } else {
      // Segunda errada: perde um coração e vê a resposta certa.
      btn.classList.add("bad");
      window.Fx.play(btn, "shake");
      run.hearts -= 1;
      setHearts(run.hearts);
      window.Fx.play(document.getElementById("hearts"), "shake");
      const good = buttons.find((b) => String(b.getAttribute("data-choice")) === String(p.correct));
      if (good) {
        good.hidden = false;
        good.classList.add("ok", "reveal");
      }
      const shown = sayAnswer(p, p.kind === "words" ? speakLabel(p.correct) : String(p.correct));
      const right = "A resposta certa é " + p.correct + ".";
      document.getElementById("god-line").textContent = right;
      const spoken = shown ? "A resposta certa é " + shown + "." : "Olha, a resposta certa está a verde.";
      if (run.hearts <= 0) {
        afterChoice(spoken + " Descansa e tenta outra vez.", () => {
          stopTalk();
          show("map");
          renderMap();
        }, 2200);
        return;
      }
      afterChoice(spoken, () => {
        run.i += 1;
        nextQuestion();
      }, 1800);
    }
  }

  // Nos trilhos falados, a voz diz o elogio (ou a resposta certa) e só depois
  // passa à pergunta seguinte. Nas contas fica calada e só espera um pouco.
  function afterChoice(text, fn, wait) {
    // Depois de acertar há tempo para ver o verde antes da pergunta seguinte.
    const min = wait || (text.indexOf("A resposta") === 0 ? 1200 : 1300);
    // Os elogios ("Boa!", "Certo!") ficam só escritos; fala-se a resposta certa.
    const isAnswer = /^(A resposta|Olha)/.test(text);
    if (!isSpokenRun() || !isAnswer) {
      stopTalk();
      setTimeout(fn, min);
      return;
    }
    const t0 = Date.now();
    const p = run.problem;
    talk(text, () => {
      setTimeout(() => {
        if (run && run.problem === p && !screens.play.hidden) fn();
      }, Math.max(1000, min - (Date.now() - t0)));
    });
  }

  // Lê a pergunta nova sozinha (o botão Ouvir repete).
  function askAloud() {
    if (!isSpokenRun()) return stopTalk();
    const p = run.problem;
    stopTalk();
    setTimeout(() => {
      if (run && run.problem === p && !screens.play.hidden && !run.busy) talk(fullQuestionSay(p));
    }, 700);
  }

  function usePower() {
    if (!run || run.powerUsed) return;
    const god = run.god;
    const p = run.problem;
    const buttons = Array.from(document.getElementById("answers").children);
    run.powerUsed = true;
    document.getElementById("btn-power").disabled = true;
    window.Fx.play(document.getElementById("god-avatar"), "bounce");
    const kind = god.powerKind;
    if (kind === "hide1" || kind === "hide2") {
      const hideN = kind === "hide2" ? 2 : 1;
      let hidden = 0;
      buttons.forEach((b) => {
        if (hidden >= hideN) return;
        const val = b.getAttribute("data-choice") || b.textContent;
        if (String(val) !== String(p.correct) && !b.classList.contains("bad")) {
          b.hidden = true;
          hidden += 1;
        }
      });
      document.getElementById("god-line").textContent = hideN === 2 ? "Duas erradas a menos." : "Uma errada desapareceu.";
    } else if (kind === "hint") {
      const h = document.getElementById("hint-line");
      h.hidden = false;
      const msg = p.kind === "words" ? "A resposta é " + p.correct + "." : p.kind === "school" ? p.hint : mathHint(p);
      h.textContent = "💡 " + msg;
    } else if (kind === "clue") {
      const h = document.getElementById("hint-line");
      h.hidden = false;
      if (p.kind === "words") {
        const c = String(p.correct);
        h.textContent = c.length === 1 ? "💡 É só uma letra." : "💡 Começa por " + c.charAt(0) + " e tem " + c.length + " letras.";
      } else if (p.kind === "school" && typeof p.correct !== "number") {
        h.textContent = "💡 Faz grupos de dois. Sobra algum?";
      } else {
        const mid = p.kind === "school"
          ? (p.choices.every((c) => c <= 10) ? 5 : p.choices.every((c) => c <= 20) ? 10 : 50)
          : run.trail.op === "mul" ? 20 : run.trail.op === "div" ? 5 : 10;
        h.textContent = p.correct > mid ? "💡 A resposta é maior do que " + mid + "." : "💡 A resposta é " + mid + " ou menos.";
      }
    } else if (kind === "heal") {
      run.hearts = Math.min(3, run.hearts + 1);
      setHearts(run.hearts);
      window.Fx.play(document.getElementById("hearts"), "pop");
      document.getElementById("god-line").textContent = "Um coração volta a ti. ❤️";
    } else if (kind === "bonus") {
      run.bonus = true;
      document.getElementById("god-line").textContent = "A próxima certa vale mais. ⭐";
    } else if (kind === "flash") {
      const h = document.getElementById("hint-line");
      h.hidden = false;
      h.textContent = "👀 " + String(p.correct);
      setTimeout(() => { h.hidden = true; }, 2000);
    }
  }

  function finishLevel() {
    const god = run.god;
    const gods = run.chapter.gods;
    const perfect = run.mistakes === 0;
    const prev = cardRank(god.id);
    const rank = perfect ? "gold" : prev === "gold" ? "gold" : "normal";
    save.cards[god.id] = rank;
    const opened = save.trails[run.trail.id] || 1;
    if (run.level >= opened) save.trails[run.trail.id] = Math.min(gods.length, run.level + 1);
    persist();
    // Cada templo concluído conta para o tempo de nave de hoje.
    Conta.addTemple(currentPlayer());
    const stars = perfect ? 3 : run.mistakes <= 2 ? 2 : 1;
    const starBox = document.getElementById("clear-stars");
    starBox.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const s = el("span", "cstar" + (i < stars ? " on" : ""), "⭐");
      s.style.animationDelay = 0.2 + i * 0.18 + "s";
      starBox.appendChild(s);
    }
    document.getElementById("clear-kicker").textContent = perfect ? "✨ Carta dourada! ✨" : "Templo concluído!";
    document.getElementById("clear-title").textContent = god.name;
    document.getElementById("clear-note").textContent = (perfect
      ? (isWordRun() ? "Palavras todas certas! " : "Contas todas certas! ") + "A carta de " + god.name + " brilha a ouro."
      : "Libertaste " + god.name + ". Acerta tudo à primeira para a carta dourada.") + " " + vialiPerkText(god.id, rank);
    paintCard(document.getElementById("clear-card"), god, rank);
    document.getElementById("clear-card").classList.add("pop");
    const nave = document.getElementById("clear-nave");
    nave.textContent = naveNote();
    nave.hidden = !nave.textContent;
    show("clear");
  }

  // Frase sobre a nave Viali no fim do templo (só onde a regra da nave vale).
  function naveNote() {
    const p = currentPlayer();
    if (!p || !Conta.gateApplies() || Conta.today(p).unlocked) return "";
    const r = Conta.rules();
    const t = Conta.today(p);
    if (t.temples % r.temples === 0) return "🚀 Ganhaste " + r.minutes + " minutos de nave!";
    const falta = Conta.templesToNext(p);
    return "🚀 Mais " + falta + (falta === 1 ? " templo" : " templos") + " para ganhares " + r.minutes + " minutos de nave.";
  }

  function goMapHome() {
    if (visibleTrails(activeChapter).length === 1) {
      renderChapters();
      show("chapters");
      return;
    }
    renderTrails();
    show("trails");
  }

  document.getElementById("btn-start").addEventListener("click", () => {
    renderChapters();
    show("chapters");
  });
  // Os jogadores criam-se e trocam-se no ecrã inicial.
  document.getElementById("btn-player").addEventListener("click", () => {
    location.href = HOME + "#jogadores";
  });
  document.getElementById("btn-chapters-home").addEventListener("click", () => {
    refreshWho();
    show("menu");
  });
  document.getElementById("btn-komidex-home").addEventListener("click", () => {
    dexBack = "menu";
    dexAlbum = activeChapter;
    renderDex();
    show("dex");
  });
  document.getElementById("btn-trails-home").addEventListener("click", () => {
    renderChapters();
    show("chapters");
  });
  document.getElementById("btn-trails-dex").addEventListener("click", () => {
    dexBack = "trails";
    dexAlbum = activeChapter;
    renderDex();
    show("dex");
  });
  document.getElementById("btn-map-home").addEventListener("click", goMapHome);
  document.getElementById("btn-map-dex").addEventListener("click", () => {
    dexBack = "map";
    dexAlbum = activeChapter;
    renderDex();
    show("dex");
  });
  document.getElementById("btn-play-back").addEventListener("click", () => {
    stopTalk();
    renderMap();
    show("map");
  });
  function hearQuestion() {
    if (!run || !run.problem || !isSpokenRun()) return;
    talk(fullQuestionSay(run.problem));
  }
  document.getElementById("btn-hear").addEventListener("click", hearQuestion);
  // Tocar na pergunta (por exemplo no 🔊 grande) também a lê.
  document.getElementById("sum").addEventListener("click", hearQuestion);
  document.getElementById("btn-power").addEventListener("click", usePower);
  document.getElementById("btn-clear-map").addEventListener("click", () => {
    renderMap();
    show("map");
  });
  document.getElementById("btn-clear-dex").addEventListener("click", () => {
    dexBack = "map";
    dexAlbum = run ? run.chapter : activeChapter;
    renderDex();
    show("dex");
  });
  document.getElementById("btn-dex-back").addEventListener("click", () => {
    if (dexBack === "map") {
      renderMap();
      show("map");
    } else if (dexBack === "trails") {
      renderTrails();
      show("trails");
    } else {
      refreshWho();
      show("menu");
    }
  });
  document.getElementById("btn-card-back").addEventListener("click", () => {
    renderDex();
    show("dex");
  });

  refreshWho();
  persist();
  show("menu");
})();
