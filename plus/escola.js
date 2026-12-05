// Trilho "Escola do Olimpo": perguntas de matemática pelo livro
// "Vamos!" – Matemática – 1.º ano. Níveis a–j.
// Até 5 anos: níveis a–h. Com 6 anos ou mais: níveis c–j.
(() => {
  "use strict";

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const SCHOOL_LEVELS = [
    { key: "a", name: "Contar até 5" },
    { key: "b", name: "Números até 10" },
    { key: "c", name: "Adição até 10" },
    { key: "d", name: "Subtração até 10" },
    { key: "e", name: "Amigos do 10 e a dezena" },
    { key: "f", name: "Números até 20" },
    { key: "g", name: "Pares, ímpares e até 50" },
    { key: "h", name: "Quadro do 100" },
    { key: "i", name: "Dezenas até 100" },
    { key: "j", name: "Desafio do 100" },
  ];

  const ITEMS = [
    { e: "🍎", one: "maçã", many: "maçãs", g: "f" },
    { e: "⭐", one: "estrela", many: "estrelas", g: "f" },
    { e: "🐟", one: "peixe", many: "peixes", g: "m" },
    { e: "🌸", one: "flor", many: "flores", g: "f" },
    { e: "🎈", one: "balão", many: "balões", g: "m" },
    { e: "🐞", one: "joaninha", many: "joaninhas", g: "f" },
    { e: "🍪", one: "bolacha", many: "bolachas", g: "f" },
    { e: "🚗", one: "carro", many: "carros", g: "m" },
  ];

  const NUM_WORD = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];

  const KIDS = ["a Rita", "o Tomás", "a Inês", "o Duarte", "a Leonor", "o Martim"];

  function pick(list) {
    return list[randInt(0, list.length - 1)];
  }

  function cap(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function emojis(item, n) {
    let s = "";
    for (let i = 0; i < n; i++) s += (i > 0 && i % 5 === 0 ? " " : "") + item.e;
    return s;
  }

  function quantos(item) {
    return item.g === "f" ? "Quantas" : "Quantos";
  }

  function numChoices(correct, spread, min, max) {
    const set = new Set([correct]);
    let guard = 0;
    while (set.size < 4 && guard < 80) {
      guard += 1;
      const n = correct + randInt(-spread, spread);
      if (n >= min && n <= max) set.add(n);
    }
    let k = 1;
    while (set.size < 4) {
      if (correct + k <= max) set.add(correct + k);
      if (set.size < 4 && correct - k >= min) set.add(correct - k);
      k += 1;
    }
    return shuffle(Array.from(set));
  }

  // Singular ou plural pelo número: pl(1, "voou", "voaram") -> "voou".
  function pl(k, one, many) {
    return k === 1 ? one : many;
  }

  // Número com o nome certo: qty(1, "vela", "velas") -> "1 vela"; qty(3, ...) -> "3 velas".
  function qty(k, one, many) {
    return k + " " + pl(k, one, many);
  }

  // Histórias curtas, como no livro. Com números grandes só as que fazem sentido.
  // O número vem sempre com o nome (e o verbo) no singular ou no plural certo.
  function storyAdd(a, b) {
    const who = cap(pick(KIDS));
    const small = [
      { e: "🎂", t: "O bolo tem " + qty(a, "vela", "velas") + ". " + who + " põe mais " + qty(b, "vela", "velas") + ". Quantas velas tem o bolo?" },
      { e: "🐟", t: "No aquário há " + qty(a, "peixe", "peixes") + ". " + pl(b, "Chega", "Chegam") + " mais " + qty(b, "peixe", "peixes") + ". Quantos peixes há agora?" },
      { e: "🛗", t: "No elevador " + pl(a, "está", "estão") + " " + qty(a, "pessoa", "pessoas") + ". " + pl(b, "Entra", "Entram") + " mais " + qty(b, "pessoa", "pessoas") + ". Quantas pessoas estão no elevador?" },
    ];
    const any = [
      { e: "🃏", t: who + " tem " + qty(a, "cromo", "cromos") + ". Ganha mais " + qty(b, "cromo", "cromos") + ". Quantos cromos tem agora?" },
      { e: "📖", t: who + " leu " + qty(a, "página", "páginas") + ". Depois leu mais " + qty(b, "página", "páginas") + ". Quantas páginas leu?" },
    ];
    return pick(a + b <= 12 ? small.concat(any) : any);
  }

  function storySub(a, b) {
    const who = cap(pick(KIDS));
    const small = [
      { e: "🎈", t: "Havia " + qty(a, "balão", "balões") + ". " + pl(b, "Voou", "Voaram") + " " + qty(b, "balão", "balões") + ". Quantos balões ficaram?" },
      { e: "🍪", t: who + " tinha " + qty(a, "bolacha", "bolachas") + ". Comeu " + qty(b, "bolacha", "bolachas") + ". Quantas bolachas ficaram?" },
      { e: "🐦", t: "Na árvore " + pl(a, "estava", "estavam") + " " + qty(a, "pássaro", "pássaros") + ". " + pl(b, "Voou", "Voaram") + " " + qty(b, "pássaro", "pássaros") + ". Quantos pássaros ficaram?" },
    ];
    const any = [
      { e: "🔵", t: who + " tinha " + qty(a, "berlinde", "berlindes") + ". Perdeu " + qty(b, "berlinde", "berlindes") + ". Quantos berlindes ficaram?" },
      { e: "🃏", t: who + " tinha " + qty(a, "cromo", "cromos") + ". Deu " + qty(b, "cromo", "cromos") + " a um amigo. Quantos cromos ficaram?" },
    ];
    return pick(a <= 12 ? small.concat(any) : any);
  }

  function tensChoices(correct) {
    return numChoices(correct / 10, 2, 0, 10).map((x) => x * 10);
  }

  // Cria uma pergunta: o que se mostra, o que se diz, as escolhas e uma pista.
  function q(show, say, correct, choices, hint, cls) {
    return { show, say, correct, choices, hint, cls: cls || "" };
  }

  function countQ(min, max) {
    const item = pick(ITEMS);
    const n = randInt(min, max);
    return q(emojis(item, n), "Conta. " + quantos(item) + " " + item.many + " há?", n,
      numChoices(n, 3, 0, max + 2), "Conta devagar, um a um, com o dedo.", "count");
  }

  function addQ(maxSum, mode) {
    const a = randInt(1, maxSum - 1);
    const b = randInt(1, maxSum - a);
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    const hint = "Começa no " + big + " e conta mais " + small + ".";
    const r = mode || pick(["plain", "plain", "pics", "story"]);
    if (r === "pics" && maxSum <= 10) {
      const item = pick(ITEMS);
      return q(emojis(item, a) + " + " + emojis(item, b), "Junta as " + (item.g === "f" ? "duas" : "dois") + " partes. " + quantos(item) + " " + item.many + " há?", a + b, numChoices(a + b, 3, 0, maxSum + 3), hint, "count");
    }
    if (r === "story") {
      const s = storyAdd(a, b);
      return q(s.e + " " + s.t, s.t, a + b, numChoices(a + b, 3, 0, maxSum + 3), hint, "story");
    }
    return q(a + " + " + b, "Quanto é " + a + " mais " + b + "?", a + b, numChoices(a + b, 3, 0, maxSum + 3), hint);
  }

  function subQ(maxA, mode) {
    const a = randInt(2, maxA);
    const b = randInt(1, Math.min(a, 10));
    const hint = "Começa no " + a + " e conta " + b + " para trás.";
    const r = mode || pick(["plain", "plain", "story"]);
    if (r === "story") {
      const s = storySub(a, b);
      return q(s.e + " " + s.t, s.t, a - b, numChoices(a - b, 3, 0, maxA), hint, "story");
    }
    return q(a + " − " + b, "Quanto é " + a + " menos " + b + "?", a - b, numChoices(a - b, 3, 0, maxA), hint);
  }

  function nextQ(min, max) {
    const n = randInt(min, max - 1);
    return q(n + " → ?", "Que número vem a seguir ao " + n + "?", n + 1, numChoices(n + 1, 3, 0, max + 2), "Conta: " + n + ", e a seguir…");
  }

  function beforeQ(min, max) {
    const n = randInt(min + 1, max);
    return q("? ← " + n, "Que número vem antes do " + n + "?", n - 1, numChoices(n - 1, 3, 0, max), "Conta para trás a partir do " + n + ".");
  }

  function biggestQ(min, max) {
    const set = new Set();
    while (set.size < 4) set.add(randInt(min, max));
    const list = shuffle(Array.from(set));
    const big = Math.max.apply(null, list);
    return q("⬆️", "Qual é o maior número?", big, list, "O maior é o que vem mais à frente quando contas.");
  }

  function makeSchoolProblem(key, used) {
    let item = null;
    for (let t = 0; t < 25; t++) {
      item = schoolItem(key);
      const k = key + ":" + item.show + ":" + item.correct;
      if (!used.has(k)) {
        used.add(k);
        break;
      }
    }
    return {
      kind: "school",
      op: "school",
      prompt: item.cls === "story" ? "Ouve a história" : "Ouve e toca",
      show: item.show,
      cls: item.cls,
      say: item.say,
      correct: item.correct,
      choices: item.choices,
      hint: item.hint,
    };
  }

  function schoolItem(key) {
    const r = Math.random();
    if (key === "a") {
      if (r < 0.7) return countQ(1, 5);
      const n = randInt(1, 5);
      return q("🔊", "Toca no número " + NUM_WORD[n] + ".", n, shuffle(shuffle([1, 2, 3, 4, 5].filter((x) => x !== n)).slice(0, 3).concat(n)), "Ouve outra vez e procura o número.");
    }
    if (key === "b") {
      if (r < 0.5) return countQ(1, 10);
      if (r < 0.8) return nextQ(0, 10);
      return biggestQ(0, 10);
    }
    if (key === "c") return addQ(10);
    if (key === "d") return subQ(10);
    if (key === "e") {
      if (r < 0.5) {
        const a = randInt(1, 9);
        return q(a + " + ? = 10", a + " mais quanto dá dez?", 10 - a, numChoices(10 - a, 3, 0, 10), "São amigos do 10. Conta do " + a + " até ao 10 com os dedos.");
      }
      if (r < 0.75) {
        const item = pick(ITEMS);
        const a = randInt(1, 9);
        return q(emojis(item, a), "Há " + qty(a, item.one, item.many) + ". " + quantos(item) + " faltam para fazer dez?", 10 - a, numChoices(10 - a, 3, 0, 10), "Uma dezena são 10. Conta quantos faltam.", "count");
      }
      const u = randInt(0, 9);
      return q("1 dezena e " + qty(u, "unidade", "unidades"), "Uma dezena e " + qty(u, "unidade", "unidades") + ". Que número é?", 10 + u, numChoices(10 + u, 4, 0, 20), "Uma dezena são 10. Junta as unidades.", "story");
    }
    if (key === "f") {
      if (r < 0.35) return addQ(20, "plain");
      if (r < 0.6) {
        const a = randInt(11, 20);
        const b = randInt(1, a - 10);
        return q(a + " − " + b, "Quanto é " + a + " menos " + b + "?", a - b, numChoices(a - b, 3, 0, 20), "Começa no " + a + " e conta " + b + " para trás.");
      }
      if (r < 0.75) return nextQ(10, 20);
      if (r < 0.9) return beforeQ(10, 20);
      return addQ(20, "story");
    }
    if (key === "g") {
      if (r < 0.35) {
        const n = randInt(1, 20);
        return q(String(n), "O " + n + " é par ou ímpar?", n % 2 === 0 ? "PAR" : "ÍMPAR", ["PAR", "ÍMPAR"], "Os pares fazem grupos de dois sem sobrar nenhum.");
      }
      if (r < 0.55) {
        const s = randInt(0, 10) * 2;
        return q(s + ", " + (s + 2) + ", " + (s + 4) + ", ?", "Conta de dois em dois. " + s + ", " + (s + 2) + ", " + (s + 4) + ". Que número vem a seguir?", s + 6, numChoices(s + 6, 3, 0, 50), "Salta sempre dois números.");
      }
      if (r < 0.75) return nextQ(20, 50);
      if (r < 0.88) return beforeQ(20, 50);
      return biggestQ(20, 50);
    }
    if (key === "h") {
      if (r < 0.3) {
        const n = randInt(1, 96);
        return q(n + "  " + (n + 1) + "  _  " + (n + 3), "Que número falta? " + n + ", " + (n + 1) + ", e depois?", n + 2, numChoices(n + 2, 3, 1, 100), "Conta um a um a partir do " + n + ".");
      }
      if (r < 0.55) {
        const n = randInt(1, 89);
        return q(n + " ⬇️ ?", "No quadro do 100, que número está por baixo do " + n + "?", n + 10, numChoices(n + 10, 11, 1, 100), "Por baixo fica mais uma dezena: soma 10.");
      }
      if (r < 0.75) {
        const n = randInt(11, 99);
        return q(n + " ⬆️ ?", "No quadro do 100, que número está por cima do " + n + "?", n - 10, numChoices(n - 10, 11, 1, 100), "Por cima fica menos uma dezena: tira 10.");
      }
      const d = randInt(2, 9);
      const u = randInt(0, 9);
      return q(qty(d, "dezena", "dezenas") + " e " + qty(u, "unidade", "unidades"), qty(d, "dezena", "dezenas") + " e " + qty(u, "unidade", "unidades") + ". Que número é?", d * 10 + u, numChoices(d * 10 + u, 11, 1, 100), "Cada dezena são 10.", "story");
    }
    if (key === "i") {
      if (r < 0.3) {
        const a = randInt(1, 8);
        const b = randInt(1, 10 - a);
        return q(a * 10 + " + " + b * 10, "Quanto é " + a * 10 + " mais " + b * 10 + "?", (a + b) * 10, tensChoices((a + b) * 10),qty(a, "dezena", "dezenas") + " mais " + qty(b, "dezena", "dezenas") + ".");
      }
      if (r < 0.55) {
        const a = randInt(2, 10);
        const b = randInt(1, a - 1);
        return q(a * 10 + " − " + b * 10, "Quanto é " + a * 10 + " menos " + b * 10 + "?", (a - b) * 10, tensChoices((a - b) * 10),qty(a, "dezena", "dezenas") + " menos " + qty(b, "dezena", "dezenas") + ".");
      }
      if (r < 0.75) {
        const a = randInt(1, 9) * 10;
        return q("100 = " + a + " + ?", "Cem é igual a " + a + " mais quanto?", 100 - a, tensChoices(100 - a),"Conta de 10 em 10 desde o " + a + " até ao 100.");
      }
      const n = randInt(11, 89);
      return Math.random() < 0.5
        ? q(n + " + 10", "Quanto é " + n + " mais dez?", n + 10, numChoices(n + 10, 11, 0, 100), "Mais 10 é mais uma dezena. As unidades não mudam.")
        : q(n + " − 10", "Quanto é " + n + " menos dez?", n - 10, numChoices(n - 10, 11, 0, 100), "Menos 10 é menos uma dezena. As unidades não mudam.");
    }
    // j: problemas até 100, sem transporte.
    if (r < 0.5) {
      const a = randInt(10, 88);
      const b = randInt(1, Math.min(9 - (a % 10), 9)) + (Math.random() < 0.5 ? 0 : randInt(1, Math.floor((99 - a) / 10)) * 10);
      const total = a + b;
      if (total > 99 || (a % 10) + (b % 10) > 9) return schoolItem("i");
      const s = storyAdd(a, b);
      return q(s.e + " " + s.t, s.t, total, numChoices(total, 11, 0, 100), "Junta as dezenas com as dezenas e as unidades com as unidades.", "story");
    }
    const a = randInt(20, 99);
    const b = randInt(1, a % 10 || 1) + randInt(0, Math.floor(a / 10) - 1) * 10;
    if (b <= 0 || b > a || (b % 10) > (a % 10)) return schoolItem("i");
    const s = storySub(a, b);
    return q(s.e + " " + s.t, s.t, a - b, numChoices(a - b, 11, 0, 100), "Tira as dezenas às dezenas e as unidades às unidades.", "story");
  }

  window.Escola = {
    LEVELS: SCHOOL_LEVELS,
    // Os 8 níveis que a criança joga, pela idade.
    levelsFor(age) {
      return age && age <= 5 ? SCHOOL_LEVELS.slice(0, 8) : SCHOOL_LEVELS.slice(2, 10);
    },
    make: makeSchoolProblem,
  };
})();
