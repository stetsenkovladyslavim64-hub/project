const $ = (selector) => document.querySelector(selector);

function makeMlpFallbackPortrait({ coat, mane, maneHighlight, eye, bgTop, bgBottom, symbol, horn = false, wings = false }) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgTop}" />
          <stop offset="100%" stop-color="${bgBottom}" />
        </linearGradient>
      </defs>
      <rect width="240" height="180" fill="url(#bg)" />
      <circle cx="38" cy="32" r="2.2" fill="#fff" opacity="0.85"/>
      <circle cx="204" cy="40" r="2.5" fill="#fff" opacity="0.8"/>
      <circle cx="192" cy="146" r="2" fill="#fff" opacity="0.75"/>
      ${wings ? `<path d="M58 126 C38 96, 54 66, 86 84 C74 96, 74 114, 84 128 Z" fill="${coat}" stroke="#39245e" stroke-width="2.2"/>` : ""}
      <path d="M74 172 C76 130, 96 114, 122 114 C148 114, 168 132, 170 172 Z" fill="${coat}" stroke="#39245e" stroke-width="2.4"/>
      <path d="M76 138 C46 136, 38 158, 56 174 C66 164, 72 156, 80 154 Z" fill="${mane}" stroke="#39245e" stroke-width="2"/>
      <path d="M90 64 L84 36 L106 54 Z" fill="${coat}" stroke="#39245e" stroke-width="2.2" stroke-linejoin="round"/>
      ${horn ? `<polygon points="124,18 116,52 132,52" fill="#ffe38a" stroke="#39245e" stroke-width="2"/>` : ""}
      <ellipse cx="122" cy="84" rx="35" ry="33" fill="${coat}" stroke="#39245e" stroke-width="2.4"/>
      <path d="M88 76 C86 44, 118 36, 138 48 C154 58, 162 78, 156 102 C146 74, 114 66, 88 76 Z" fill="${mane}" stroke="#39245e" stroke-width="2.2"/>
      <path d="M104 48 C122 44, 142 54, 148 74 C136 60, 118 54, 104 48 Z" fill="${maneHighlight}"/>
      <ellipse cx="111" cy="86" rx="5.5" ry="9" fill="#ffffff" stroke="#39245e" stroke-width="1.5"/>
      <ellipse cx="112" cy="87" rx="4" ry="7" fill="${eye}"/>
      <circle cx="110.5" cy="83.5" r="2.2" fill="#ffffff"/>
      <ellipse cx="134" cy="86" rx="5.5" ry="9" fill="#ffffff" stroke="#39245e" stroke-width="1.5"/>
      <ellipse cx="135" cy="87" rx="4" ry="7" fill="${eye}"/>
      <circle cx="133.5" cy="83.5" r="2.2" fill="#ffffff"/>
      <path d="M118 101 Q124 106 130 101" fill="none" stroke="#39245e" stroke-width="2" stroke-linecap="round"/>
      <text x="122" y="152" text-anchor="middle" font-size="22">${symbol}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const savedWarps = localStorage.getItem("ponyWarps");
const savedTickets = localStorage.getItem("ponyTickets");

const state = {
  crystals: Number(localStorage.getItem("ponyCrystals")) || 1280,
  warps: savedWarps !== null ? Number(savedWarps) : savedTickets !== null ? Number(savedTickets) : 45,
  pity: Number(localStorage.getItem("ponyPity")) || 0,
  history: JSON.parse(localStorage.getItem("ponyHistory") || "[]")
};

const ponyPool = [
  {
    name: "Fallenstar",
    race: "Alicorn",
    rarity: 5,
    image: "./fallenstar.jpg",
    fallback: makeMlpFallbackPortrait({
      coat: "#433b73",
      mane: "#261d4d",
      maneHighlight: "#9fc5ff",
      eye: "#f2a93b",
      bgTop: "#49378f",
      bgBottom: "#1e1642",
      symbol: "☄",
      horn: true,
      wings: true
    })
  },
  {
    name: "Velvet Breeze",
    race: "Pegasus",
    rarity: 4,
    image: "./velvet-breeze.jpg",
    fallback: makeMlpFallbackPortrait({
      coat: "#b8ebd6",
      mane: "#f28c9f",
      maneHighlight: "#fff1d0",
      eye: "#2e9e73",
      bgTop: "#b8e6ff",
      bgBottom: "#74b9e8",
      symbol: "🌸",
      wings: true
    })
  },
  {
    name: "Pippin Spark",
    race: "Unicorn",
    rarity: 4,
    image: "./pippin-spark.jpg",
    fallback: makeMlpFallbackPortrait({
      coat: "#ffd08a",
      mane: "#6b7be0",
      maneHighlight: "#7de2d1",
      eye: "#7c4dff",
      bgTop: "#cbb8ff",
      bgBottom: "#7e64c7",
      symbol: "✨",
      horn: true
    })
  },
  {
    name: "Berry Swirl",
    race: "Earth Pony",
    rarity: 3,
    image: "./berry-swirl.jpg",
    fallback: makeMlpFallbackPortrait({
      coat: "#f8b4d2",
      mane: "#d94f8a",
      maneHighlight: "#fff3c4",
      eye: "#3b82f6",
      bgTop: "#ffd9ec",
      bgBottom: "#e598c0",
      symbol: "🧁"
    })
  },
  {
    name: "Clover Dash",
    race: "Earth Pony",
    rarity: 3,
    image: "",
    fallback: makeMlpFallbackPortrait({
      coat: "#fff3b8",
      mane: "#56b870",
      maneHighlight: "#b7f0ad",
      eye: "#2f855a",
      bgTop: "#d9f7be",
      bgBottom: "#73c284",
      symbol: "🍀"
    })
  },
  {
    name: "Dewdrop Glimmer",
    race: "Pegasus",
    rarity: 3,
    image: "",
    fallback: makeMlpFallbackPortrait({
      coat: "#c4e4ff",
      mane: "#5b8def",
      maneHighlight: "#e0f2fe",
      eye: "#4338ca",
      bgTop: "#dbeafe",
      bgBottom: "#7da8f5",
      symbol: "💧",
      wings: true
    })
  }
];

function applyPortrait(imgEl, pony) {
  imgEl.src = pony.image || pony.fallback;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = pony.fallback;
  };
}

const featuredImg = $("#featuredCharacterImg");
if (featuredImg) {
  applyPortrait(featuredImg, ponyPool[0]);
}

function persist() {
  localStorage.setItem("ponyCrystals", state.crystals);
  localStorage.setItem("ponyWarps", state.warps);
  localStorage.setItem("ponyPity", state.pity);
  localStorage.setItem("ponyHistory", JSON.stringify(state.history));
}

function render() {
  $("#crystalCount").textContent = state.crystals;
  $("#warpCount").textContent = state.warps;
  $("#pityCount").textContent = state.pity;
  $("#pityFill").style.width = `${(state.pity / 90) * 100}%`;
  $("#guaranteeText").textContent = `Guaranteed 5★ in ${90 - state.pity} pulls!`;
  persist();
}

function choosePony() {
  let rarity;
  if (state.pity >= 89 || Math.random() < 0.01) rarity = 5;
  else if (Math.random() < 0.09) rarity = 4;
  else rarity = 3;

  const eligible = ponyPool.filter(pony => pony.rarity === rarity);
  return eligible[Math.floor(Math.random() * eligible.length)] || ponyPool[ponyPool.length - 1];
}

function pull(count) {
  const warpsUsed = Math.min(state.warps, count);
  const crystalsNeeded = (count - warpsUsed) * 160;
  if (state.crystals < crystalsNeeded) {
    showInfo(
      "Not enough resources",
      `You need ${crystalsNeeded - state.crystals} more crystals to complete Larp ×${count}. Your ${warpsUsed} available larp${warpsUsed === 1 ? "" : "s"} will be used first.`
    );
    return;
  }
  state.warps -= warpsUsed;
  state.crystals -= crystalsNeeded;
  const results = [];
  for (let i = 0; i < count; i++) {
    const pony = choosePony();
    results.push(pony);
    state.pity = pony.rarity === 5 ? 0 : state.pity + 1;
    state.history.unshift({
      name: pony.name,
      race: pony.race,
      rarity: pony.rarity,
      date: new Date().toLocaleString()
    });
  }
  state.history = state.history.slice(0, 50);
  render();
  showResults(results);
}

function showResults(results) {
  $("#resultTitle").textContent = results.length === 1 ? `${results[0].name} arrived!` : `${results.length} ponies discovered!`;
  $("#resultMessage").textContent = "Your new Equestria friends have been added to your larp history.";
  const grid = $("#resultGrid");
  grid.replaceChildren();

  results.forEach(pony => {
    const isFiveStar = pony.rarity === 5;
    const card = document.createElement("div");
    card.className = isFiveStar
      ? "min-h-[132px] border-2 border-[#f2c65a] rounded-2xl bg-[linear-gradient(155deg,#fff9e6,#e4cdfc)] flex flex-col items-center justify-center text-center p-2 shadow-[0_6px_16px_rgba(214,158,46,0.38)]"
      : "min-h-[132px] border border-[#d7b9ef] rounded-2xl bg-[linear-gradient(155deg,#ffffff,#ead8fa)] flex flex-col items-center justify-center text-center p-2 shadow-[0_3px_10px_rgba(104,68,153,0.16)]";

    if (pony.image) {
      const img = document.createElement("img");
      img.alt = pony.name;
      img.className = "w-full h-[72px] object-cover rounded-xl border border-[#d7b9ef] mb-1.5";
      applyPortrait(img, pony);
      card.append(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.textContent = "Тут повинна була бути поні";
      placeholder.className = "w-full h-[72px] rounded-xl border border-[#d7b9ef] mb-1.5 bg-[#e3cdf8] text-[#593587] text-xs font-semibold flex items-center justify-center text-center px-2";
      card.append(placeholder);
    }

    const name = document.createElement("strong");
    name.textContent = pony.name;
    name.className = "text-[12px] leading-tight text-[#39245e]";
    card.append(name);

    const race = document.createElement("span");
    race.textContent = pony.race;
    race.className = "mt-0.5 px-2 py-[1px] rounded-full bg-[#e3cdf8] text-[#593587] text-[10px] font-bold";
    card.append(race);

    const rarity = document.createElement("span");
    rarity.className = "text-[#b87c1e] text-[11px] font-extrabold mt-0.5";
    rarity.textContent = `${"★".repeat(pony.rarity)} ${pony.rarity}★`;
    card.append(rarity);

    grid.append(card);
  });

  $("#resultDialog").showModal();
}

function showInfo(title, content, kicker = "EVENT INFORMATION") {
  $("#infoKicker").textContent = kicker;
  $("#infoTitle").textContent = title;
  $("#infoContent").textContent = content;
  $("#infoDialog").showModal();
}

document.querySelectorAll("[data-pull]").forEach(button => {
  button.addEventListener("click", () => pull(Number(button.dataset.pull || button.dataset.count)));
});

$("#detailsButton").addEventListener("click", () => {
  showInfo(
    "Starlight Dream — Fallenstar",
    "Featured 5★ Character: Fallenstar (Alicorn).\n4★ Ponies: Velvet Breeze (Pegasus), Pippin Spark (Unicorn).\n3★ Ponies: Berry Swirl (Earth Pony), Clover Dash (Earth Pony), Dewdrop Glimmer (Pegasus).\n\nRates: 5★ 1%, 4★ 9%, 3★ 90%. Guaranteed 5★ Fallenstar at 90 pulls.",
    "WARP DETAILS"
  );
});

$("#trialButton").addEventListener("click", () => {
  showInfo(
    "Character Trial — Fallenstar",
    "Trial mode preview: test Fallenstar's celestial magic and starlight flight inside your Pony Gacha stage.",
    "CHARACTER PREVIEW"
  );
});

$("#addCrystals").addEventListener("click", () => { state.crystals += 160; render(); });
$("#addWarps").addEventListener("click", () => { state.warps += 10; render(); });
$("#exchangeWarps").addEventListener("click", () => {
  if (state.crystals < 160) {
    showInfo("Not enough crystals", "You need 160 crystals to exchange for 1 larp.");
    return;
  }
  state.crystals -= 160;
  state.warps += 1;
  render();
});

$("#historyButton").addEventListener("click", () => {
  const lines = state.history.length
    ? state.history.slice(0, 15).map((item, i) => `${i + 1}. ${item.name} (${item.race}) — ${item.rarity}★ · ${item.date}`).join("\n")
    : "No larp results yet. Press Larp ×1 or Larp ×10!";
  showInfo("Recent Larp History", lines, "YOUR RECORD");
});

$("#helpButton").addEventListener("click", () => {
  showInfo("Larp Guide", "Larp ×1 uses 1 larp and Larp ×10 uses 10. Available larps are spent first; each remaining pull costs 160 crystals. Exchange 160 crystals for 1 larp. Every pull increases your pity counter and guarantees 5★ Fallenstar by pull 90.", "QUICK GUIDE");
});

$("#settingsButton").addEventListener("click", () => {
  showInfo("Pony Gacha", "Progress, crystals, larps, and larp history are saved automatically in your browser's localStorage.", "SETTINGS");
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

render();