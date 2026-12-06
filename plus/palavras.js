// Capítulo "Palavras" do Plus, pela ordem do livro "Vamos!" – Português – 1.º ano.
// 6 trilhos de 8 templos: vogais, ditongos e depois cada consoante.
// Só palavras e expressões de português de Portugal.
// Palavras escritas com as sílabas separadas por "-" e, se houver, o desenho.
(() => {
  "use strict";

  const V = "aeiouáéíóúâêôãõà";
  const VOWEL = "[" + V + "]";

  // ---------- Templos ----------
  // som: como se diz o som em voz alta.
  // words: palavras do templo (a resposta certa vem sempre daqui).
  // has: a palavra tem o som?  gap: o que se apaga em "Que letra falta?".
  // pool: letras erradas para "Que letra falta?".  start: o som pode começar a palavra.
  const TRAILS = [
    {
      id: "w1",
      name: "Vogais e ditongos",
      label: "Unidade 1",
      symbol: "A E I",
      hint: "As vogais pela ordem do livro: i, u, o, a, e. Depois os ditongos.",
      temples: [
        { name: "Letra i", kind: "vowel", letter: "i", som: "i", start: true, has: /[ií]/, gap: /i/, pool: ["u", "e", "a", "o"],
          words: ["i-lha:🏝️", "i-gre-ja:⛪", "i-glu:🛖", "í-man:🧲", "i-o-gur-te"] },
        { name: "Letra u", kind: "vowel", letter: "u", som: "u", start: true, has: /[uú]/, gap: /u/, pool: ["i", "o", "a", "e"],
          words: ["u-vas:🍇", "u-nha:💅", "ur-so:🐻", "u-ni-cór-ni-o:🦄", "um:1️⃣"] },
        { name: "Letra o", kind: "vowel", letter: "o", som: "ó", start: true, has: /[oóô]/, gap: /o/, pool: ["u", "a", "e", "i"],
          words: ["o-lho:👁️", "o-ve-lha:🐑", "o-vo:🥚", "ó-cu-los:👓", "o-re-lha:👂", "on-da:🌊", "oi-to:8️⃣"] },
        { name: "Letra a", kind: "vowel", letter: "a", som: "á", start: true, has: /[aáâã]/, gap: /a/, pool: ["o", "e", "i", "u"],
          words: ["a-be-lha:🐝", "á-gui-a:🦅", "á-gua:💧", "ár-vo-re:🌳", "a-vi-ão:✈️", "a-nel:💍", "a-ra-nha:🕷️", "a-na-nás:🍍", "a-vó:👵", "an-jo:👼"] },
        { name: "Letra e", kind: "vowel", letter: "e", som: "é", start: true, has: /[eéê]/, gap: /e/, pool: ["a", "i", "o", "u"],
          words: ["e-le-fan-te:🐘", "es-tre-la:⭐", "er-va:🌿", "é-gua:🐴", "es-co-la:🏫", "es-pa-da:🗡️"] },
        { name: "As cinco vogais", kind: "vowels" },
        { name: "Ditongos ai, au, ei, eu, oi, ou", kind: "diph", set: ["ai", "au", "ei", "eu", "oi", "ou"],
          words: ["pai:👨", "cai-xa:📦", "au-la", "lei-te:🥛", "rei:🤴", "pneu:🛞", "mu-seu:🏛️", "noi-te:🌃", "oi-to:8️⃣", "tou-ro:🐂", "ou-ro:🥇", "pei-xe:🐟", "ba-lei-a:🐋"] },
        { name: "Ditongos ão, ãe, õe", kind: "diph", set: ["ão", "ãe", "õe", "ai"],
          words: ["pão:🍞", "cão:🐕", "mão:✋", "le-ão:🦁", "a-vi-ão:✈️", "co-ra-ção:❤️", "mãe:👩", "pães:🥖", "cães:🐕‍🦺", "li-mões:🍋", "ba-lões:🎈", "le-ões"] },
      ],
    },
    {
      id: "w2",
      name: "Primeiras consoantes",
      label: "Unidade 2",
      symbol: "P T L",
      hint: "p, t, l, d, m, v, c e q, como no livro.",
      temples: [
        { name: "Letra p", letter: "p", som: "pê", start: true, has: /p/, gap: /p/, pool: ["t", "b", "d", "l"],
          words: ["pa-to:🦆", "pi-po-cas:🍿", "pe-na:🪶", "pa-ne-la:🍲", "pe-ra:🍐", "pei-xe:🐟", "pão:🍞", "pé:🦶", "pa-pa-gai-o:🦜", "pin-guim:🐧", "por-co:🐷", "pa-lha-ço:🤡", "pi-a-no:🎹", "pom-bo:🕊️", "pi-ão"] },
        { name: "Letra t", letter: "t", som: "tê", start: true, has: /t/, gap: /t/, pool: ["p", "d", "l", "f"],
          words: ["tei-a:🕸️", "tu-ba-rão:🦈", "te-le-mó-vel:📱", "tar-ta-ru-ga:🐢", "to-ma-te:🍅", "ti-gre:🐯", "tam-bor:🥁", "tou-ro:🐂", "tra-tor:🚜", "ten-da:⛺", "tre-vo:🍀", "tá-xi:🚕"] },
        { name: "Letra l", letter: "l", som: "éle", start: true, has: /l/, gap: /l/, pool: ["t", "n", "r", "d"],
          words: ["lu-pa:🔍", "lâm-pa-da:💡", "la-gar-ta:🐛", "lá-pis:✏️", "le-ão:🦁", "lu-a:🌙", "li-mão:🍋", "la-ran-ja:🍊", "li-vro:📖", "lo-bo:🐺", "lei-te:🥛", "lu-la:🦑", "la-ço:🎀"] },
        { name: "Letra d", letter: "d", som: "dê", start: true, has: /d/, gap: /d/, pool: ["t", "b", "p", "l"],
          words: ["da-do:🎲", "de-do:☝️", "den-te:🦷", "do-ce:🍬", "di-nos-sau-ro:🦕", "dra-gão:🐉", "dois:2️⃣", "dez:🔟"] },
        { name: "Letra m", letter: "m", som: "éme", start: true, has: /m/, gap: /m/, pool: ["n", "p", "b", "v"],
          words: ["ma-çã:🍎", "ma-ca-co:🐒", "me-lan-ci-a:🍉", "mo-chi-la:🎒", "mar-te-lo:🔨", "mo-ta:🏍️", "mãe:👩", "mel:🍯", "mi-lho:🌽", "mo-ran-go:🍓", "mão:✋", "mo-cho:🦉", "mos-ca:🪰"] },
        { name: "Letra v", letter: "v", som: "vê", start: true, has: /v/, gap: /v/, pool: ["f", "b", "m", "t"],
          words: ["va-ca:🐄", "vi-o-li-no:🎻", "ve-la:🕯️", "vul-cão:🌋", "vas-sou-ra:🧹", "ves-ti-do:👗", "va-so:🏺"] },
        { name: "ca, co, cu", letter: "c", som: "cá, có, cu", start: true, has: /c(?=[aouáóúã])/, gap: /c(?=[aouáóúã])/, pool: ["g", "q", "t", "p"],
          words: ["ca-sa:🏠", "ca-va-lo:🐎", "cão:🐕", "co-e-lho:🐇", "ca-ma:🛏️", "ca-ra-col:🐌", "co-po:🥤", "ca-ma-rão:🦐", "co-gu-me-lo:🍄", "ca-ne-ta:🖊️", "co-co:🥥", "cas-te-lo:🏰"] },
        { name: "Letra q", letter: "q", som: "quê", start: true, has: /qu/, gap: /qu/, pool: ["gu", "cu", "pu"],
          words: ["quei-jo:🧀", "qua-dro:🖼️", "qua-tro:4️⃣", "qua-dra-do:🟧", "a-quá-ri-o"] },
      ],
    },
    {
      id: "w3",
      name: "n, r, b e g",
      label: "Unidade 3",
      symbol: "N R",
      hint: "n, r, rr, r entre vogais, ar-er-ir-or-ur, b, g, gue e gui.",
      temples: [
        { name: "Letra n", letter: "n", som: "éne", start: true, has: /n/, gap: /n/, pool: ["m", "l", "r", "d"],
          words: ["na-riz:👃", "nu-vem:☁️", "ne-ve:❄️", "na-vi-o:🚢", "no-ve:9️⃣", "ni-nho:🪺", "noi-te:🌃"] },
        { name: "Letra r", letter: "r", som: "érre, como em rato", start: true, has: /^r/, gap: /^r/, pool: ["l", "n", "t", "d"],
          words: ["ra-to:🐭", "ro-sa:🌹", "ra-po-sa:🦊", "rã:🐸", "rei:🤴", "ro-bô:🤖", "ro-da:🛞"] },
        { name: "rr", letter: "rr", som: "dois érres, como em carro", has: /rr/, gap: /rr/, pool: ["r", "ss", "l"],
          words: ["car-ro:🚗", "ter-ra:🌍", "gar-ra-fa:🍾", "bur-ro:🫏", "ser-ra:🪚", "tor-re:🗼", "sor-ri-so:😀", "gui-tar-ra:🎸"] },
        { name: "r entre vogais", letter: "r", som: "r, como em pera", has: new RegExp("(?<=" + VOWEL + ")r(?=" + VOWEL + ")"), gap: new RegExp("(?<=" + VOWEL + ")r(?=" + VOWEL + ")"), pool: ["rr", "l", "n"],
          words: ["ca-ra-col:🐌", "pe-ra:🍐", "a-ra-nha:🕷️", "ba-ra-ta:🪳", "co-ro-a:👑", "gi-ra-fa:🦒", "ce-nou-ra:🥕", "ou-ro:🥇", "a-ma-re-lo:🟡"] },
        { name: "ar, er, ir, or, ur", letter: "r", som: "ar, er, ir, or, ur", has: new RegExp("(?<=" + VOWEL + ")r(?!" + VOWEL + "|r)"), gap: new RegExp("(?<=" + VOWEL + ")r(?!" + VOWEL + "|r)"), pool: ["l", "s", "n"],
          words: ["ár-vo-re:🌳", "tar-ta-ru-ga:🐢", "por-co:🐷", "bor-bo-le-ta:🦋", "gar-fo:🍴", "er-va:🌿", "cir-co:🎪", "ur-so:🐻", "flor:🌸", "mar:🌊", "tam-bor:🥁", "tra-tor:🚜"] },
        { name: "Letra b", letter: "b", som: "bê", start: true, has: /b/, gap: /b/, pool: ["p", "d", "v", "m"],
          words: ["ba-na-na:🍌", "bo-la:⚽", "ba-lão:🎈", "ba-lei-a:🐋", "bar-co:⛵", "bo-lo:🎂", "bi-ci-cle-ta:🚲", "bo-ne-ca:🪆", "bo-ta:👢", "ba-ta-ta:🥔", "bru-xa:🧙", "bal-de:🪣", "bom-bei-ro:🧑‍🚒"] },
        { name: "ga, go, gu", letter: "g", som: "gá, gó, gu", start: true, has: /g(?=[aoáóã]|u(?![eiéí]))/, gap: /g(?=[aoáóãu])/, pool: ["c", "j", "q", "t"],
          words: ["ga-to:🐈", "ga-li-nha:🐔", "gol-fi-nho:🐬", "ga-lo:🐓", "gar-fo:🍴", "go-ta:💧", "gor-ro"] },
        { name: "gue, gui", letter: "gu", som: "gue e gui, como em guitarra", has: /gu[eiéí]/, gap: /gu(?=[eiéí])/, pool: ["g", "j", "qu"],
          words: ["gui-tar-ra:🎸", "fo-guei-ra:🔥", "á-gui-a:🦅", "pin-guim:🐧", "fo-gue-te:🚀"] },
      ],
    },
    {
      id: "w4",
      name: "j, f, s e ç",
      label: "Unidade 4",
      symbol: "J F S",
      hint: "j, ge e gi, f, s, ss, ce e ci, ça-ço-çu, as-es-is-os-us.",
      temples: [
        { name: "Letra j", letter: "j", som: "jota", start: true, has: /j/, gap: /j/, pool: ["g", "x", "s", "z"],
          words: ["ja-ne-la:🪟", "jo-a-ni-nha:🐞", "ji-pe:🚙", "jar-dim:🏡", "lo-ja:🏬", "an-jo:👼", "la-ran-ja:🍊", "quei-jo:🧀", "ce-re-ja:🍒", "i-gre-ja:⛪"] },
        { name: "ge, gi", letter: "g", som: "ge e gi, como em girafa", start: true, has: /g(?=[eiéí])/, gap: /g(?=[eiéí])/, pool: ["j", "x", "s", "c"],
          words: ["gi-ra-fa:🦒", "ge-la-do:🍦", "ge-lo:🧊", "gi-ras-sol:🌻", "gi-gan-te"] },
        { name: "Letra f", letter: "f", som: "éfe", start: true, has: /f/, gap: /f/, pool: ["v", "p", "t", "s"],
          words: ["fa-ca:🔪", "fo-ca:🦭", "fa-da:🧚", "fo-lha:🍃", "fan-tas-ma:👻", "fo-gue-te:🚀", "fo-guei-ra:🔥", "flor:🌸", "fla-min-go:🦩", "flau-ta:🪈"] },
        { name: "Letra s", letter: "s", som: "ésse, como em sapo", start: true, has: /^s/, gap: /^s/, pool: ["z", "c", "x", "ç"],
          words: ["sa-po:🐸", "so-pa:🍲", "sol:☀️", "sa-pa-to:👞", "se-te:7️⃣", "si-no:🔔", "so-fá:🛋️", "sa-la-da:🥗", "se-rei-a:🧜", "seis:6️⃣"] },
        { name: "ss", letter: "ss", som: "dois ésses, como em pássaro", has: /ss/, gap: /ss/, pool: ["s", "ç", "c"],
          words: ["pás-sa-ro:🐦", "vas-sou-ra:🧹", "os-so:🦴", "pês-se-go:🍑", "mas-sa:🍝"] },
        { name: "ce, ci", letter: "c", som: "ce e ci, como em cebola", start: true, has: /c(?=[eiéíê])/, gap: /c(?=[eiéíê])/, pool: ["s", "ç", "z", "x"],
          words: ["ce-bo-la:🧅", "ce-nou-ra:🥕", "ci-ne-ma:🎬", "ce-re-ja:🍒", "cin-co:5️⃣", "ci-sne:🦢", "bi-ci-cle-ta:🚲", "do-ce:🍬", "cir-co:🎪"] },
        { name: "ça, ço, çu", letter: "ç", som: "cê de cedilha", has: /ç/, gap: /ç/, pool: ["c", "s", "z"],
          words: ["co-ra-ção:❤️", "ma-çã:🍎", "pa-lha-ço:🤡", "cal-ças:👖", "la-ço:🎀", "a-çú-car", "ca-be-ça"] },
        { name: "as, es, is, os, us", letter: "s", som: "s no fim da sílaba, como em lápis", has: new RegExp("(?<=" + VOWEL + ")s(?!" + VOWEL + "|s)"), gap: new RegExp("(?<=" + VOWEL + ")s(?!" + VOWEL + "|s)"), pool: ["z", "r", "l"],
          words: ["lá-pis:✏️", "u-vas:🍇", "ó-cu-los:👓", "pi-po-cas:🍿", "es-co-la:🏫", "es-tre-la:⭐", "es-pa-da:🗡️", "mos-ca:🪰", "cas-te-lo:🏰", "bús-so-la:🧭", "as-tro-nau-ta:🧑‍🚀"] },
      ],
    },
    {
      id: "w5",
      name: "z, h, x e ch",
      label: "Unidade 5",
      symbol: "Z H X",
      hint: "ãos-ões-ães, z, s entre vogais, az-ez-iz-oz-uz, h, x, ch e k-w-y.",
      temples: [
        { name: "ãos, ões, ães", kind: "diph", ask: "Como acaba a palavra?", set: ["ãos", "ões", "ães", "ão", "ãe"],
          words: ["mãos:🙌", "pães:🥖", "cães:🐕‍🦺", "li-mões:🍋", "ba-lões:🎈", "a-vi-ões:✈️", "le-ões:🦁", "co-ra-ções:💕", "ir-mãos:👬"] },
        { name: "Letra z", letter: "z", som: "zê", start: true, has: /z/, gap: /z/, pool: ["s", "ç", "j", "x"],
          words: ["ze-bra:🦓", "ze-ro:0️⃣", "a-zei-to-na:🫒", "bu-zi-na:📯", "a-zul:🔵"] },
        { name: "s entre vogais", letter: "s", som: "s com som de z, como em casa", has: new RegExp("(?<=" + VOWEL + ")s(?=" + VOWEL + ")"), gap: new RegExp("(?<=" + VOWEL + ")s(?=" + VOWEL + ")"), pool: ["ss", "ç", "c"],
          words: ["ca-sa:🏠", "ro-sa:🌹", "ca-mi-sa:👕", "ra-po-sa:🦊", "va-so:🏺", "mú-si-ca:🎵", "pre-sen-te:🎁", "ca-sa-co:🧥"] },
        { name: "az, ez, iz, oz, uz", letter: "z", som: "z no fim, como em nariz", has: /z$/, gap: /z$/, pool: ["s", "x", "r"],
          words: ["na-riz:👃", "luz:💡", "cruz:✝️", "ar-roz:🍚", "xa-drez:♟️", "paz:☮️", "voz:🗣️", "noz"] },
        { name: "Letra h", letter: "h", som: "agá, que não se ouve", start: true, has: /^h/, gap: /^h/, pool: ["n", "m", "c"],
          words: ["hi-po-pó-ta-mo:🦛", "he-li-cóp-te-ro:🚁", "hos-pi-tal:🏥", "ham-búr-guer:🍔", "ho-mem:👨", "he-rói:🦸"] },
        { name: "Letra x", letter: "x", som: "xis", start: true, has: /x/, gap: /x/, pool: ["ch", "s", "z", "j"],
          words: ["xa-drez:♟️", "li-xo:🗑️", "pei-xe:🐟", "cai-xa:📦", "bru-xa:🧙", "ro-xo:🟣", "tá-xi:🚕"] },
        { name: "ch", letter: "ch", som: "chê, como em chave", start: true, has: /ch/, gap: /ch/, pool: ["x", "lh", "nh"],
          words: ["cha-péu:🎩", "cha-ve:🔑", "cho-co-la-te:🍫", "chu-va:🌧️", "chá:🍵", "chu-pa-chu-pa:🍭", "mo-chi-la:🎒", "mo-cho:🦉"] },
        { name: "k, w, y", kind: "kwy", letter: "k", som: "k, w ou y", has: /[kwy]/, gap: /[kwy]/, pool: ["c", "v", "i"],
          words: ["ki-wi:🥝", "ko-a-la:🐨", "ka-ra-té:🥋", "yo-ga:🧘"] },
      ],
    },
    {
      id: "w6",
      name: "Alfabeto e grupos",
      label: "Unidade 6",
      symbol: "A–Z",
      hint: "O alfabeto, al-an-am, nh, lh e os grupos br e bl.",
      temples: [
        { name: "Alfabeto", kind: "abc" },
        { name: "al, el, il, ol, ul", letter: "l", som: "l no fim da sílaba, como em sol", has: new RegExp("(?<=" + VOWEL + ")l(?!" + VOWEL + "|h)"), gap: new RegExp("(?<=" + VOWEL + ")l(?!" + VOWEL + "|h)"), pool: ["r", "s", "n"],
          words: ["sol:☀️", "cal-ças:👖", "pol-vo:🐙", "bal-de:🪣", "al-fa-ce:🥬", "mel:🍯", "a-nel:💍", "pa-pel:📄", "a-zul:🔵", "ca-ra-col:🐌", "gol-fi-nho:🐬", "fu-te-bol:⚽"] },
        { name: "an, en, in, on, un", letter: "n", som: "an, en, in, on, un", has: new RegExp("(?<=" + VOWEL + ")n(?!" + VOWEL + "|h)"), gap: new RegExp("(?<=" + VOWEL + ")n(?!" + VOWEL + "|h)"), pool: ["m", "r", "l"],
          words: ["an-jo:👼", "on-da:🌊", "pon-te:🌉", "den-te:🦷", "ten-da:⛺", "mun-do:🌍", "lan-ter-na:🔦", "man-ga:🥭", "can-gu-ru:🦘", "e-le-fan-te:🐘", "me-lan-ci-a:🍉", "fan-tas-ma:👻"] },
        { name: "am, em, im, om, um", letter: "m", som: "am, em, im, om, um", has: new RegExp("(?<=" + VOWEL + ")m(?!" + VOWEL + ")"), gap: new RegExp("(?<=" + VOWEL + ")m(?!" + VOWEL + ")"), pool: ["n", "r", "l"],
          words: ["tam-bor:🥁", "pom-bo:🕊️", "bom-bei-ro:🧑‍🚒", "com-boi-o:🚂", "nu-vem:☁️", "pu-dim:🍮", "ho-mem:👨", "lâm-pa-da:💡", "jar-dim:🏡", "pin-guim:🐧", "ham-búr-guer:🍔"] },
        { name: "nh", letter: "nh", som: "nh, como em ninho", has: /nh/, gap: /nh/, pool: ["lh", "ch", "n"],
          words: ["ni-nho:🪺", "a-ra-nha:🕷️", "ga-li-nha:🐔", "u-nha:💅", "jo-a-ni-nha:🐞", "pin-tai-nho:🐤", "gol-fi-nho:🐬", "ma-nhã:🌅"] },
        { name: "lh", letter: "lh", som: "lh, como em olho", has: /lh/, gap: /lh/, pool: ["nh", "ch", "l"],
          words: ["o-lho:👁️", "o-ve-lha:🐑", "a-be-lha:🐝", "co-e-lho:🐇", "fo-lha:🍃", "mi-lho:🌽", "o-re-lha:👂", "pa-lha-ço:🤡"] },
        { name: "br, cr, dr, gr, pr, tr, vr", letter: "r", som: "br, cr, dr, gr, pr, tr e vr", has: /[bcdfgptv]r/, gap: /[bcdfgptv]r/, pool: ["bl", "pl", "fl", "cl"],
          words: ["bru-xa:🧙", "co-bra:🐍", "cro-co-di-lo:🐊", "dra-gão:🐉", "pe-dra:🪨", "qua-dro:🖼️", "gri-lo:🦗", "ti-gre:🐯", "pra-to:🍽️", "pre-sen-te:🎁", "tra-tor:🚜", "tre-vo:🍀", "li-vro:📖", "bró-co-los:🥦"] },
        { name: "bl, cl, fl, gl, pl, tl", letter: "l", som: "bl, cl, fl, gl, pl e tl", has: /[bcdfgpt]l/, gap: /[bcdfgpt]l/, pool: ["br", "pr", "fr", "tr"],
          words: ["blu-sa:👚", "blo-co:🧱", "bi-ci-cle-ta:🚲", "flor:🌸", "fla-min-go:🦩", "flau-ta:🪈", "glo-bo:🌐", "pla-ne-ta:🪐", "plan-ta:🪴", "a-tle-ta:🏃"] },
      ],
    },
  ];

  // Grupos de letras não se dizem em voz alta (a voz lê-os letra a letra e confunde):
  // a pergunta falada usa antes uma palavra de exemplo com o mesmo som.
  const SPOKEN_EXAMPLES = {
    "ca, co, cu": ["casa", "cama", "copo"],
    "rr": ["carro", "torre", "burro"],
    "r entre vogais": ["pera", "girafa", "barata"],
    "ar, er, ir, or, ur": ["mar", "flor", "porco"],
    "ga, go, gu": ["gato", "galo", "gota"],
    "gue, gui": ["guitarra", "foguete", "águia"],
    "ge, gi": ["girafa", "gelo", "gelado"],
    "ss": ["pássaro", "osso", "massa"],
    "ce, ci": ["cebola", "cinco", "cinema"],
    "ça, ço, çu": ["maçã", "laço", "palhaço"],
    "as, es, is, os, us": ["lápis", "escola", "mosca"],
    "s entre vogais": ["casa", "rosa", "vaso"],
    "az, ez, iz, oz, uz": ["nariz", "luz", "arroz"],
    "ch": ["chave", "chuva", "chá"],
    "al, el, il, ol, ul": ["sol", "mel", "papel"],
    "an, en, in, on, un": ["onda", "ponte", "dente"],
    "am, em, im, om, um": ["pombo", "tambor", "pudim"],
    "nh": ["ninho", "unha", "aranha"],
    "lh": ["olho", "folha", "milho"],
    "br, cr, dr, gr, pr, tr, vr": ["cobra", "livro", "tigre"],
    "bl, cl, fl, gl, pl, tl": ["flor", "planta", "bloco"],
  };
  TRAILS.forEach((tr) => tr.temples.forEach((t) => {
    if (SPOKEN_EXAMPLES[t.name]) t.ex = SPOKEN_EXAMPLES[t.name];
  }));

  // ---------- Banco de palavras (tirado dos templos) ----------
  const BANK = {};
  TRAILS.forEach((tr) => tr.temples.forEach((t) => {
    t.list = (t.words || []).map((raw) => {
      const [syl, icon] = raw.split(":");
      const w = syl.replace(/-/g, "");
      if (!BANK[w]) BANK[w] = { w, syl: syl.split("-"), icon: icon || "" };
      else if (!BANK[w].icon && icon) BANK[w].icon = icon;
      return w;
    });
  }));
  const ALL = Object.keys(BANK);

  // Palavras verdadeiras que não estão no banco. Servem para "Que letra falta?":
  // uma letra errada nunca pode formar outra palavra (VACA/FACA, TENDA/LENDA, MOCHO/MOLHO).
  const MORE_WORDS = ("alho anda bala bata bela bico bola bois bombo bota cama caca calo capo caro casa cinco cisco " +
    "coala cola copa corro cota crus data dei deve dose doze dão ela ele faca fada fala fenda feia gama gata gato " +
    "ioga jato jota lado lata lei lenda lente leve liso lombo louro maca mala mal malga marco mas mata maça mesa mola " +
    "molho nata nicho nota nua não oco olha olho osso par parco pata pela pena pente pois polo porte rala rato renda " +
    "roca rola roça rua saca sala sela selo sete sola talo tato taça tela toca toco toda tombo topo tosse tua tão " +
    "vaca venda vão voga vos zinco").split(" ");
  const DICT = new Set(ALL.concat(MORE_WORDS));

  const LETTER_NAME = {
    a: "á", b: "bê", c: "cê", d: "dê", e: "é", f: "éfe", g: "guê", h: "agá", i: "i", j: "jota",
    k: "capa", l: "éle", m: "éme", n: "éne", o: "ó", p: "pê", q: "quê", r: "érre", s: "ésse",
    t: "tê", u: "u", v: "vê", w: "dâblio", x: "xis", y: "ípsilon", z: "zê",
  };
  const ABC = "abcdefghijklmnopqrstuvwxyz".split("");
  const VOWELS = ["a", "e", "i", "o", "u"];
  const CONSONANTS = ["p", "t", "l", "d", "m", "v", "n", "r", "b", "f"];

  function randInt(a, b) {
    return a + Math.floor(Math.random() * (b - a + 1));
  }
  function pick(list) {
    return list[randInt(0, list.length - 1)];
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function up(s) {
    return String(s).toLocaleUpperCase("pt-PT");
  }
  function icon(w) {
    return BANK[w] ? BANK[w].icon : "";
  }

  // Escolhe n palavras do banco que cumprem ok(), com desenhos diferentes da certa.
  function others(n, ok, avoid) {
    const used = new Set(avoid.map((w) => icon(w)).filter(Boolean));
    const out = [];
    shuffle(ALL).forEach((w) => {
      if (out.length >= n || avoid.includes(w) || !ok(w)) return;
      const ic = icon(w);
      if (ic && used.has(ic)) return;
      if (ic) used.add(ic);
      out.push(w);
    });
    return out;
  }

  // Sílabas simples: sem vogais seguidas (assim a contagem não tem dúvidas).
  function simpleSyllables(w) {
    return !new RegExp(VOWEL + VOWEL).test(w);
  }

  // Cada pergunta: o que se mostra (focus), o que se diz (say),
  // a resposta certa, as erradas e se as escolhas são palavras (para as ler).
  function item(prompt, focus, say, correct, wrong, words) {
    return { prompt, focus, say, correct, wrong, words: !!words };
  }

  // Tira os acentos (para comparar a primeira letra: "íman" começa por i).
  function base(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // "pê" -> "a letra pê"; sons compostos ficam como estão.
  function somText(t) {
    return /^[^ ,]+$/.test(t.som) ? "a letra " + t.som : t.som;
  }

  // O que se escreve no ecrã: a letra em si ("a letra P"), não o nome dela ("pê").
  // Os templos de sons mostram o nome do templo ("ca, co, cu", "rr").
  function somWrite(t) {
    if (t.kind === "kwy") return "a letra K, W ou Y";
    if (/^Letra /.test(t.name)) return "a letra " + t.letter.toUpperCase();
    return t.name;
  }

  // As palavras erradas não podem ter a letra do templo (nem com outro som),
  // para não confundir: no templo do "r entre vogais" não aparece MARTELO.
  function lacks(t, x) {
    const letter = base(t.letter || "");
    return !t.has.test(x) && !(letter && base(x).includes(letter[0]));
  }

  function qStarts(t) {
    const w = pick(t.list.filter((x) => t.has.test(x) && x.search(t.gap) === 0));
    if (!w) return null;
    const first = base(w)[0];
    const wrong = others(3, (x) => base(x)[0] !== first, [w]);
    if (wrong.length < 3) return null;
    const ex = exampleFor(t, [w].concat(wrong));
    const say = ex ? "Qual palavra começa como " + ex + "?" : "Qual palavra começa com " + somText(t) + "?";
    return item("Qual palavra começa com " + somWrite(t) + "?", "🔊", say, up(w), wrong.map(up), true);
  }

  // Palavra de exemplo do templo que não seja nenhuma das escolhas.
  function exampleFor(t, avoid) {
    if (!t.ex) return null;
    return t.ex.find((x) => !avoid.includes(x)) || null;
  }

  function qHas(t) {
    const w = pick(t.list.filter((x) => t.has.test(x)));
    if (!w) return null;
    const wrong = others(3, (x) => lacks(t, x), [w]);
    if (wrong.length < 3) return null;
    const ex = exampleFor(t, [w].concat(wrong));
    const say = t.kind === "kwy"
      ? "Qual palavra tem a letra capa, dâblio ou ípsilon?"
      : ex ? "Qual palavra tem o mesmo som que " + ex + "?" : "Qual palavra tem " + somText(t) + "?";
    return item("Qual palavra tem " + somWrite(t) + "?", "🔊", say, up(w), wrong.map(up), true);
  }

  function qGap(t) {
    const w = pick(t.list.filter((x) => t.gap.test(x)));
    if (!w) return null;
    const m = w.match(t.gap);
    const shown = w.slice(0, m.index) + "_".repeat(m[0].length) + w.slice(m.index + m[0].length);
    const fill = (x) => w.slice(0, m.index) + x + w.slice(m.index + m[0].length);
    const wrong = shuffle(t.pool.filter((x) => x !== m[0] && !DICT.has(fill(x)))).slice(0, 3);
    if (wrong.length < 3) return null;
    const many = m[0].length > 1;
    return item(many ? "Que letras faltam?" : "Que letra falta?", up(shown),
      "A palavra é " + w + ". " + (many ? "Que letras faltam?" : "Que letra falta?"), up(m[0]), wrong.map(up), false);
  }

  function qHear(t) {
    const w = pick(t.list);
    const wrong = others(3, (x) => x[0] === w[0], [w]);
    const fill = others(3 - wrong.length, () => true, [w].concat(wrong));
    return item("Ouve a palavra. Qual é?", "🔊", "Ouve: " + w + ". Qual é?", up(w), wrong.concat(fill).map(up), false);
  }

  function qSyllables(t) {
    const list = t.list.filter(simpleSyllables);
    if (!list.length) return null;
    const w = pick(list);
    const n = BANK[w].syl.length;
    const wrong = shuffle([1, 2, 3, 4, 5].filter((x) => x !== n)).slice(0, 3);
    return item("Quantas sílabas tem?", up(w), w + ". Bate as palmas. Quantas sílabas tem?", String(n), wrong.map(String), false);
  }

  function qLetter(letter, pool) {
    const wrong = shuffle(pool.filter((x) => x !== letter)).slice(0, 3);
    return item("Toca na letra", "🔊", "Toca na letra " + LETTER_NAME[letter] + ".", up(letter), wrong.map(up), false);
  }

  function qBig(letter, pool) {
    const wrong = shuffle(pool.filter((x) => x !== letter)).slice(0, 3);
    return item("Qual é a maiúscula?", letter, "Esta é a letra " + LETTER_NAME[letter] + " pequenina. Qual é a grande?", up(letter), wrong.map(up), false);
  }

  function qDiph(t) {
    const w = pick(t.list);
    const found = t.set.filter((d) => w.includes(d));
    if (!found.length) return null;
    const d = found.sort((a, b) => b.length - a.length)[0];
    const wrong = shuffle(t.set.filter((x) => x !== d && !w.includes(x))).slice(0, 3);
    if (wrong.length < 3) return null;
    const ask = t.ask || "Qual é o ditongo?";
    return item(ask, up(w), w + ". " + ask, up(d), wrong.map(up), false);
  }

  // A voz do sistema lê mal sons soltos ("ai", "ão", "õe"): diz-se antes
  // uma palavra conhecida com esse som.
  const SOUND_EXAMPLES = {
    ai: ["pai", "caixa", "baixo"],
    au: ["pau", "mau", "aula"],
    ei: ["rei", "lei", "leite"],
    eu: ["meu", "seu", "pneu"],
    oi: ["boi", "foi", "noite"],
    ou: ["ouro", "touro", "sou"],
    "ão": ["pão", "cão", "mão"],
    "ãe": ["mãe", "pães", "cães"],
    "õe": ["põe", "limões", "leões"],
    "ãos": ["mãos", "irmãos"],
    "ões": ["leões", "balões", "limões"],
    "ães": ["cães", "pães"],
  };

  // Uma palavra de exemplo para o som, que não seja nenhuma das escolhas.
  function soundExample(d, avoid) {
    const list = SOUND_EXAMPLES[d] || [d];
    return list.find((x) => !(avoid || []).includes(x)) || list[0];
  }

  function qDiphWord(t) {
    const d = pick(t.set.filter((x) => t.list.some((w) => w.includes(x))));
    const w = pick(t.list.filter((x) => x.includes(d)));
    const wrong = others(3, (x) => !t.set.some((s) => x.includes(s)), [w]);
    if (wrong.length < 3) return null;
    const ex = soundExample(d, [w].concat(wrong));
    return item("Qual tem " + up(d) + "?", "🔊", "Qual palavra tem o mesmo som que " + ex + "?", up(w), wrong.map(up), true);
  }

  function makeVowels() {
    const r = Math.random();
    if (r < 0.3) {
      const v = pick(VOWELS);
      return item("Qual destas é uma vogal?", "🔊", "Qual destas letras é uma vogal?", up(v), shuffle(CONSONANTS).slice(0, 3).map(up), false);
    }
    if (r < 0.55) {
      const vowelTemples = TRAILS[0].temples.slice(0, 5);
      const w = pick(vowelTemples.flatMap((t) => t.list));
      const wrong = others(3, (x) => !VOWELS.includes(x[0]) && !/^[áéíóú]/.test(x), [w]);
      return item("Qual começa por vogal?", "🔊", "Qual palavra começa por vogal?", up(w), wrong.map(up), true);
    }
    if (r < 0.8) {
      const t = pick(TRAILS[0].temples.slice(0, 5));
      return qGap(t);
    }
    return qBig(pick(VOWELS), VOWELS);
  }

  function makeAbc() {
    const r = Math.random();
    if (r < 0.4) {
      const i = randInt(0, 24);
      const ans = ABC[i + 1];
      const wrong = shuffle(ABC.filter((x) => x !== ans && x !== ABC[i])).slice(0, 3);
      return item("Que letra vem a seguir?", up(ABC[i]) + " → ?", "No alfabeto, que letra vem a seguir ao " + LETTER_NAME[ABC[i]] + "?", up(ans), wrong.map(up), false);
    }
    if (r < 0.7) {
      const i = randInt(1, 25);
      const ans = ABC[i - 1];
      const wrong = shuffle(ABC.filter((x) => x !== ans && x !== ABC[i])).slice(0, 3);
      return item("Que letra vem antes?", "? ← " + up(ABC[i]), "No alfabeto, que letra vem antes do " + LETTER_NAME[ABC[i]] + "?", up(ans), wrong.map(up), false);
    }
    if (r < 0.85) return qLetter(pick(ABC), ABC);
    return qBig(pick(ABC), ABC);
  }

  function makeOne(t) {
    if (t.kind === "vowels") return makeVowels();
    if (t.kind === "abc") return makeAbc();
    if (t.kind === "diph") {
      const r = Math.random();
      if (r < 0.5) return qDiph(t);
      if (r < 0.8) return qDiphWord(t);
      return qHear(t);
    }
    const types = [];
    if (t.kind === "vowel") types.push(() => qLetter(t.letter, VOWELS), () => qBig(t.letter, VOWELS));
    if (t.kind === "kwy") types.push(() => qLetter(pick(["k", "w", "y"]), ["k", "w", "y", "v", "x", "i"]));
    if (t.start) types.push(() => qStarts(t), () => qStarts(t));
    types.push(() => qHas(t), () => qHas(t), () => qGap(t), () => qGap(t), () => qGap(t), () => qHear(t), () => qSyllables(t));
    return pick(types)();
  }

  // Pergunta do templo n (1–8) do trilho. Evita repetir a mesma pergunta.
  function make(trailId, level, used) {
    const trail = TRAILS.find((x) => x.id === trailId) || TRAILS[0];
    const t = trail.temples[level - 1] || trail.temples[0];
    let q = null;
    for (let i = 0; i < 40; i++) {
      const cand = makeOne(t);
      if (!cand) continue;
      const key = cand.prompt + "|" + cand.focus + "|" + cand.correct;
      q = cand;
      if (!used.has(key)) {
        used.add(key);
        break;
      }
    }
    return q;
  }

  window.Palavras = {
    TRAILS,
    make,
    // Como dizer um som solto em voz alta: "o som de pão".
    soundSay(token) {
      const d = String(token).toLocaleLowerCase("pt-PT");
      return SOUND_EXAMPLES[d] ? "o som de " + SOUND_EXAMPLES[d][0] : null;
    },
    icon(word) {
      const w = String(word).toLocaleLowerCase("pt-PT");
      return BANK[w] ? BANK[w].icon : "";
    },
    templeName(trailId, level) {
      const trail = TRAILS.find((x) => x.id === trailId);
      return trail && trail.temples[level - 1] ? trail.temples[level - 1].name : "";
    },
  };
})();
