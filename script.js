
/* =========================================
   KOREAN LEARNING STUDIO - script.js
   ========================================= */

const groups = [
  {
    id: "basic",
    title: "Basic Consonants",
    letters: [
      ["ㄱ", "Giyeok", "g/k"],
      ["ㄴ", "Nieun", "n"],
      ["ㄷ", "Digeut", "d/t"],
      ["ㄹ", "Rieul", "r/l"],
      ["ㅁ", "Mieum", "m"],
      ["ㅂ", "Bieup", "b/p"],
      ["ㅅ", "Siot", "s"],
      ["ㅇ", "Ieung", "silent/ng"],
      ["ㅈ", "Jieut", "j"],
      ["ㅊ", "Chieut", "ch"],
      ["ㅋ", "Kieuk", "k"],
      ["ㅌ", "Tieut", "t"],
      ["ㅍ", "Pieup", "p"],
      ["ㅎ", "Hieut", "h"]
    ]
  },
  {
    id: "double",
    title: "Double Consonants",
    letters: [
      ["ㄲ", "Ssang Giyeok", "kk"],
      ["ㄸ", "Ssang Digeut", "tt"],
      ["ㅃ", "Ssang Bieup", "pp"],
      ["ㅆ", "Ssang Siot", "ss"],
      ["ㅉ", "Ssang Jieut", "jj"]
    ]
  },
  {
    id: "vowels",
    title: "Basic Vowels",
    letters: [
      ["ㅏ", "A", "a"],
      ["ㅑ", "Ya", "ya"],
      ["ㅓ", "Eo", "eo"],
      ["ㅕ", "Yeo", "yeo"],
      ["ㅗ", "O", "o"],
      ["ㅛ", "Yo", "yo"],
      ["ㅜ", "U", "u"],
      ["ㅠ", "Yu", "yu"],
      ["ㅡ", "Eu", "eu"],
      ["ㅣ", "I", "i"]
    ]
  },
  {
    id: "doubleVowels",
    title: "Compound Vowels",
    letters: [
      ["ㅐ", "Ae", "ae"],
      ["ㅒ", "Yae", "yae"],
      ["ㅔ", "E", "e"],
      ["ㅖ", "Ye", "ye"],
      ["ㅘ", "Wa", "wa"],
      ["ㅙ", "Wae", "wae"],
      ["ㅚ", "Oe", "oe"],
      ["ㅝ", "Wo", "wo"],
      ["ㅞ", "We", "we"],
      ["ㅟ", "Wi", "wi"],
      ["ㅢ", "Ui", "ui"]
    ]
  }
];

/* =========================================
   STROKE INSTRUCTIONS
   ========================================= */

const tips = {
  "ㄱ": "Draw the top horizontal line first, then draw the right vertical line.",
  "ㄴ": "Draw the vertical line first, then draw the bottom horizontal line.",
  "ㄷ": "Draw the top line, then the left vertical line, and finally the bottom line.",
  "ㄹ": "Draw each line separately in the correct order.",
  "ㅁ": "Draw all four sides in sequence.",
  "ㅂ": "Draw the top line, middle line, and then the side lines.",
  "ㅅ": "Draw two diagonal lines from the top.",
  "ㅇ": "Draw one complete circular shape.",
  "ㅈ": "Draw the top horizontal line first, followed by two diagonal lines.",
  "ㅊ": "Draw the small top line, the middle line, and then the diagonal lines.",
  "ㅋ": "Draw the ㄱ shape with one additional middle line.",
  "ㅌ": "Draw the horizontal and vertical lines in sequence.",
  "ㅍ": "Draw the horizontal and vertical lines in the correct order.",
  "ㅎ": "Draw the top lines first, followed by the circle.",
  "ㅏ": "Draw the vertical line first, then the short right-side line.",
  "ㅑ": "Draw the vertical line first, then the two short right-side lines.",
  "ㅓ": "Draw the vertical line first, then the short left-side line.",
  "ㅕ": "Draw the vertical line first, then the two short left-side lines.",
  "ㅗ": "Draw the horizontal line first, then the upward vertical line.",
  "ㅛ": "Draw the horizontal line first, then the two upward lines.",
  "ㅜ": "Draw the horizontal line first, then the downward vertical line.",
  "ㅠ": "Draw the horizontal line first, then the two downward lines.",
  "ㅡ": "Draw one horizontal line from left to right.",
  "ㅣ": "Draw one vertical line from top to bottom."
};

/* =========================================
   STROKE DIRECTION GUIDES
   ========================================= */

const guidePaths = {
  "ㄱ": [
    ["M35 28 L92 28", 1, 60, 15],
    ["M92 28 L92 82", 2, 108, 55]
  ],

  "ㄴ": [
    ["M35 25 L35 85", 1, 20, 55],
    ["M35 85 L92 85", 2, 65, 103]
  ],

  "ㄷ": [
    ["M30 28 L95 28", 1, 60, 15],
    ["M30 28 L30 82", 2, 15, 55],
    ["M30 82 L95 82", 3, 65, 101]
  ],

  "ㄹ": [
    ["M30 25 L90 25", 1, 60, 12],
    ["M90 25 L90 48", 1, 105, 38],
    ["M90 48 L30 48", 2, 60, 65],
    ["M30 48 L30 78", 3, 15, 65],
    ["M30 78 L90 78", 3, 60, 98]
  ],

  "ㅁ": [
    ["M30 25 L90 25", 1, 60, 12],
    ["M90 25 L90 85", 2, 105, 55],
    ["M90 85 L30 85", 3, 60, 103],
    ["M30 85 L30 25", 4, 15, 55]
  ],

  "ㅂ": [

    ["M30 25 L30 85", 1, 15, 55],
    ["M30 55 L90 55", 3, 60, 43],
    ["M90 25 L90 85", 2, 105, 55],
    ["M30 85 L90 85", 4, 60, 103]
  ],

  "ㅅ": [
    ["M60 25 L30 78", 1, 42, 50],
    ["M60 25 L90 78", 2, 78, 50]
  ],

  "ㅇ": [
    ["M60 20 C100 20 105 90 60 90 C15 90 20 20 60 20", 1, 90, 20]
  ],

  "ㅈ": [
    ["M25 30 L95 30", 1, 60, 15],
    ["M60 30 L30 80", 2, 42, 55],
    ["M60 30 L90 80", 3, 78, 55]
  ],

  "ㅊ": [
    ["M40 15 L80 15", 1, 60, 5],
    ["M25 35 L95 35", 2, 60, 30],
    ["M60 35 L30 82", 3, 42, 55],
    ["M60 35 L90 82", 4, 78, 55]
  ],

  "ㅋ": [
    ["M30 25 L90 25", 1, 60, 12],
    ["M90 25 L90 82", 1, 105, 55],
    ["M30 52 L90 52", 2, 60, 40]
  ],

  "ㅌ": [
    ["M30 25 L90 25", 1, 60, 12],
    ["M30 25 L30 85", 2, 15, 55],
    ["M30 55 L90 55", 3, 60, 43],
    ["M30 85 L90 85", 2, 60, 103]
  ],

  "ㅍ": [
    ["M30 30 L90 30", 1, 60, 17],
    ["M30 70 L90 70", 2, 60, 60],
    ["M40 30 L40 70", 3, 25, 50],
    ["M80 30 L80 70", 4, 95, 50]
  ],

  "ㅎ": [
    ["M40 20 L80 20", 1, 60, 10],
    ["M25 40 L95 40", 2, 60, 30],
    ["M60 55 C85 55 85 90 60 90 C35 90 35 55 60 55", 3, 60, 50]
  ],

  /* DOUBLE CONSONANTS */

  "ㄲ": [
    ["M15 28 L48 28", 1, 30, 15],
    ["M48 28 L48 80", 2, 62, 55],
    ["M68 28 L105 28", 3, 85, 15],
    ["M105 28 L105 80", 4, 115, 55]
  ],

  "ㄸ": [
    ["M15 25 L48 25", 1, 30, 12],
    ["M15 25 L15 80", 2, 5, 55],
    ["M15 80 L48 80", 3, 30, 98],
    ["M68 25 L105 25", 4, 85, 12],
    ["M68 25 L68 80", 5, 58, 55],
    ["M68 80 L105 80", 6, 85, 98]
  ],

  "ㅃ": [

     ["M30 25 L30 85", 1, 15, 55],
    ["M30 55 L90 55", 3, 60, 43],
    ["M90 25 L90 85", 2, 105, 55],
    ["M30 85 L90 85", 4, 60, 103]

  ],

  "ㅆ": [
    ["M30 25 L15 65", 1, 20, 45],
    ["M30 25 L48 65", 2, 45, 45],
    ["M85 25 L68 65", 3, 75, 45],
    ["M85 25 L105 65", 4, 100, 45]
  ],


  "ㅉ": [
    ["M25 28 L95 28", 1, 60, 15],
    ["M30 25 L15 65", 1, 20, 45],
    ["M30 25 L48 65", 2, 45, 45],
    ["M85 25 L68 65", 3, 75, 45],
    ["M85 25 L105 65", 4, 100, 45]
  ],


  /* BASIC VOWELS */

  "ㅏ": [
    ["M45 15 L45 90", 1, 25, 55],
    ["M45 52 L82 52", 2, 65, 40]
  ],

  "ㅑ": [
    ["M45 15 L45 90", 1, 25, 55],
    ["M45 40 L78 40", 2, 62, 28],
    ["M45 65 L78 65", 3, 62, 53]
  ],

  "ㅓ": [
    ["M65 15 L65 90", 1, 85, 55],
    ["M28 52 L65 52", 2, 40, 38]
  ],

  "ㅕ": [
    ["M65 15 L65 90", 1, 85, 55],
    ["M30 40 L65 40", 2, 45, 27],
    ["M30 65 L65 65", 3, 45, 52]
  ],

  "ㅗ": [
    ["M20 65 L100 65", 1, 60, 82],
    ["M60 65 L60 25", 2, 78, 42]
  ],

  "ㅛ": [
    ["M20 65 L100 65", 1, 60, 82],
    ["M45 65 L45 28", 2, 30, 45],
    ["M75 65 L75 28", 3, 90, 45]
  ],

  "ㅜ": [
    ["M20 35 L100 35", 1, 60, 15],
    ["M60 35 L60 78", 2, 78, 58]
  ],

  "ㅠ": [
    ["M20 35 L100 35", 1, 60, 15],
    ["M45 35 L45 75", 2, 30, 55],
    ["M75 35 L75 75", 3, 90, 55]
  ],

  "ㅡ": [
    ["M20 55 L100 55", 1, 60, 35]
  ],

  "ㅣ": [
    ["M60 15 L60 90", 1, 80, 55]
  ],

  /* COMPOUND VOWELS */

  "ㅐ": [
    ["M35 15 L35 90", 1, 15, 55],
    ["M35 52 L65 52", 2, 50, 40],
    ["M80 15 L80 90", 3, 100, 55]
  ],

  "ㅒ": [
    ["M35 15 L35 90", 1, 15, 55],
    ["M35 40 L60 40", 2, 48, 28],
    ["M35 65 L60 65", 3, 48, 53],
    ["M85 15 L85 90", 4, 105, 55]
  ],

  "ㅔ": [
    ["M30 15 L30 90", 1, 12, 55],
    ["M30 52 L85 52", 2, 55, 40],
    ["M85 15 L85 90", 3, 105, 55]
  ],

  "ㅖ": [
    ["M30 15 L30 90", 1, 12, 55],
    ["M30 40 L85 40", 2, 55, 28],
    ["M30 65 L85 65", 3, 55, 53],
    ["M85 15 L85 90", 4, 105, 55]
  ],

  "ㅘ": [
    ["M15 65 L65 65", 1, 40, 82],
   ["M40 35 L40 75", 2, 55, 55],
    ["M85 15 L85 90", 3, 105, 55],
    ["M85 52 L110 52", 4, 100, 40]
  ],

  "ㅙ": [
    ["M15 65 L55 65", 1, 35, 82],
    ["M40 35 L40 75", 2, 45, 55],
    ["M65 15 L65 90", 3, 59, 45],
    ["M65 52 L85 52", 4, 75, 40],
    ["M100 15 L100 90", 5, 115, 55]
  ],

  "ㅚ": [
    ["M20 65 L100 65", 1, 60, 82],
   ["M40 35 L40 75", 2, 55, 55],
    ["M100 15 L100 90", 3, 115, 55]
  ],

  "ㅝ": [
    ["M15 35 L65 35", 1, 40, 18],
    ["M40 35 L40 75", 2, 55, 55],
    ["M100 15 L100 90", 3, 115, 55],
    ["M65 52 L100 52", 4, 82, 40]
  ],

  "ㅞ": [
    ["M15 35 L55 35", 1, 35, 18],
    ["M35 35 L35 75", 2, 50, 55],
    ["M65 15 L65 90", 3, 59, 70],
    ["M65 52 L85 52", 4, 75, 40],
    ["M100 15 L100 90", 5, 115, 55]
  ],

  "ㅟ": [
    ["M15 35 L100 35", 1, 60, 18],
    ["M60 35 L60 75", 2, 78, 55],
    ["M100 15 L100 90", 3, 115, 55]
  ],

  "ㅢ": [
    ["M15 55 L65 55", 1, 40, 35],

    ["M100 15 L100 90", 2, 115, 55]
  ]
};

/* =========================================
   GLOBAL VARIABLES
   ========================================= */

let selected = null;
let arrowCounter = 0;

/* =========================================
   CREATE STROKE DIAGRAM
   ========================================= */

function createDiagram(letter, large = false) {
  const size = large ? 220 : 105;
  const paths = guidePaths[letter] || [];

  const svg = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );

  svg.setAttribute("viewBox", "0 0 120 120");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.classList.add(large ? "large-stroke" : "small-stroke");

  const defs = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "defs"
  );

  const markerId = "arrow-" + (++arrowCounter);

  const marker = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "marker"
  );

  marker.setAttribute("id", markerId);
  marker.setAttribute("markerWidth", "7");
  marker.setAttribute("markerHeight", "7");
  marker.setAttribute("refX", "5");
  marker.setAttribute("refY", "3");
  marker.setAttribute("orient", "auto");
  marker.setAttribute("markerUnits", "userSpaceOnUse");

  const arrowHead = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );

  arrowHead.setAttribute("d", "M0 0 L6 3 L0 6");
  arrowHead.setAttribute("fill", "none");
  arrowHead.setAttribute("stroke", "#e53935");
  arrowHead.setAttribute("stroke-width", "1.4");

  marker.appendChild(arrowHead);
  defs.appendChild(marker);
  svg.appendChild(defs);

  /* Display Korean character */

  const glyph = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "text"
  );

  glyph.setAttribute("x", "60");
  glyph.setAttribute("y", "88");
  glyph.setAttribute("text-anchor", "middle");
  glyph.setAttribute("font-size", "88");
  glyph.setAttribute("font-weight", "700");
  glyph.setAttribute(
    "font-family",
    "'Malgun Gothic', 'Noto Sans KR', sans-serif"
  );
  glyph.setAttribute("fill", "#171717");
  glyph.textContent = letter;

  svg.appendChild(glyph);

  /* Draw red stroke direction arrows */

  paths.forEach(([pathData, number, x, y]) => {
    const path = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

    path.setAttribute("d", pathData);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#e53935");
    path.setAttribute("stroke-width", large ? "1.8" : "1.3");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("marker-end", `url(#${markerId})`);

    svg.appendChild(path);

    const label = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "text"
    );

    label.setAttribute("x", x);
    label.setAttribute("y", y);
    label.setAttribute("fill", "#d62828");
    label.setAttribute("font-size", large ? "10" : "8");
    label.setAttribute("font-weight", "bold");
    label.setAttribute("text-anchor", "middle");
    label.textContent = number;

    svg.appendChild(label);
  });

  return svg;
}

/* =========================================
   RENDER ALL LETTER BOXES
   ========================================= */

function renderGroups() {
  groups.forEach(group => {
    const container = document.getElementById(group.id);
    if (!container) return;

    container.innerHTML = "";

    group.letters.forEach(([letter, title, sound]) => {
      const card = document.createElement("div");
      card.className = "letter-card";
      card.tabIndex = 0;

      card.style.boxSizing = "border-box";
      card.style.border = "1px solid #d8dce3";
      card.style.borderRadius = "12px";
      card.style.padding = "12px";
      card.style.margin = "6px";
      card.style.textAlign = "center";
      card.style.cursor = "pointer";
      card.style.background = "#ffffff";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.style.alignItems = "center";
      card.style.justifyContent = "center";

      const diagram = createDiagram(letter);

      const name = document.createElement("h3");
      name.textContent = letter;

      const details = document.createElement("p");
      details.textContent = title;

      const pronunciation = document.createElement("span");
      pronunciation.textContent = sound;

      card.appendChild(diagram);
      card.appendChild(name);
      card.appendChild(details);
      card.appendChild(pronunciation);

      card.addEventListener("click", () => {
        selectLetter(letter, title, sound);
      });

      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectLetter(letter, title, sound);
        }
      });

      container.appendChild(card);
    });
  });
}

/* =========================================
   SELECT A KOREAN LETTER
   ========================================= */

function selectLetter(letter, title, sound) {
  selected = letter;

  const bigLetter = document.getElementById("bigLetter");
  const letterTitle = document.getElementById("letterTitle");
  const soundElement = document.getElementById("sound");
  const tip = document.getElementById("tip");
  const selectedStrokes = document.getElementById("selectedStrokes");
  const strokeStatus = document.getElementById("strokeStatus");

  if (bigLetter) bigLetter.textContent = letter;
  if (letterTitle) letterTitle.textContent = title;
  if (soundElement) soundElement.textContent = sound;

  if (tip) {
    tip.textContent = tips[letter] ||
      "Practice this character one stroke at a time.";
  }

  if (selectedStrokes) {
    selectedStrokes.innerHTML = "";
    selectedStrokes.appendChild(createDiagram(letter, true));
  }

  if (strokeStatus) {
    const count = (guidePaths[letter] || []).length;

    strokeStatus.textContent = count
      ? `${count} stroke guide(s)`
      : "Stroke guide not available";
  }

  const example = document.getElementById("example");
  const meaning = document.getElementById("meaning");

  if (example) example.textContent = "";
  if (meaning) meaning.textContent = "";
}

/* =========================================
   KOREAN PRONUNCIATION
   ========================================= */

function speak() {
  if (!selected || !("speechSynthesis" in window)) return;

  const utterance = new SpeechSynthesisUtterance(selected);
  utterance.lang = "ko-KR";
  utterance.rate = 0.75;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

/* =========================================
   SOUND BUTTON
   ========================================= */

const soundButton = document.getElementById("soundButton");

if (soundButton) {
  soundButton.addEventListener("click", speak);
}

/* =========================================
   INITIALIZE WEBSITE
   ========================================= */

renderGroups();

if (groups.length && groups[0].letters.length) {
  const [firstLetter, firstTitle, firstSound] = groups[0].letters[0];
  selectLetter(firstLetter, firstTitle, firstSound);
}
