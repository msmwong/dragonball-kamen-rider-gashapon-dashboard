"use strict";

const STORAGE_KEY = "gashapon-marks-v1";
const MARKS = ["watch", "want", "owned"];
const MARK_LABELS = { watch: "Watch", want: "Want", owned: "Owned" };

let releases = [];
let activeFilter = "all";
let searchTerm = "";
let marks = loadMarks();

function loadMarks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveMarks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

function monthLabel(isoDate) {
  const date = new Date(isoDate + "T00:00:00");
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function franchiseClass(franchise) {
  return franchise === "Dragon Ball" ? "db" : "kr";
}

function markButtons(release) {
  return MARKS.map((mark) => {
    const on = (marks[release.id] || []).includes(mark);
    return `<button class="mark-btn${on ? " is-on" : ""}" data-mark="${mark}" data-id="${escapeHtml(release.id)}" aria-pressed="${on}">${MARK_LABELS[mark]}</button>`;
  }).join("");
}

function cardHtml(release) {
  const chips = release.lineup.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  return `
  <article class="card">
    <div class="card-media">
      <img src="${escapeHtml(release.image)}" alt="${escapeHtml(release.imageAlt)}" loading="lazy" />
      <span class="franchise-badge ${franchiseClass(release.franchise)}">${escapeHtml(release.franchise)} · ${escapeHtml(release.category || "Gashapon")}</span>
      <span class="price-badge">${escapeHtml(release.priceLabel || "")}</span>
    </div>
    <div class="card-body">
      <h3>${escapeHtml(release.name)}</h3>
      <p class="name-ja">${escapeHtml(release.nameJa || "")}</p>
      <p class="release-line">${escapeHtml(release.releaseLabel)}</p>
      <ul class="chips">${chips}</ul>
      <p class="meta">${escapeHtml(release.lineupNote)}</p>
      <p class="meta">${release.types} types · ${escapeHtml(release.channel)}</p>
      <div class="card-actions">
        ${markButtons(release)}
        <a class="source-link" href="${escapeHtml(release.sourceUrl)}" target="_blank" rel="noopener">Source: ${escapeHtml(release.sourceName)}</a>
      </div>
    </div>
  </article>`;
}

function heroHtml(release) {
  if (!release) return "";
  const chips = release.lineup.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  return `
  <article class="hero-card">
    <div class="hero-media">
      <img src="${escapeHtml(release.image)}" alt="${escapeHtml(release.imageAlt)}" />
    </div>
    <div class="hero-body">
      <span class="next-label">Next drop · ${escapeHtml(release.franchise)} · ${escapeHtml(release.category || "Gashapon")}</span>
      <h2>${escapeHtml(release.name)}</h2>
      <p class="release-line">${escapeHtml(release.releaseLabel)} · ${escapeHtml(release.priceLabel || "")}</p>
      <ul class="chips">${chips}</ul>
      <p class="meta">${escapeHtml(release.lineupNote)}</p>
      <div class="card-actions">
        ${markButtons(release)}
        <a class="source-link" href="${escapeHtml(release.sourceUrl)}" target="_blank" rel="noopener">Source: ${escapeHtml(release.sourceName)}</a>
      </div>
    </div>
  </article>`;
}

function visibleReleases() {
  return releases.filter((release) => {
    if (activeFilter === "watchlist") {
      if (!(marks[release.id] || []).length) return false;
    } else if (["Gashapon", "Cards", "Stickers"].includes(activeFilter)) {
      if ((release.category || "Gashapon") !== activeFilter) return false;
    } else if (activeFilter !== "all" && release.franchise !== activeFilter) {
      return false;
    }
    if (searchTerm) {
      const haystack = [release.name, release.nameJa, release.franchise, release.category, ...release.lineup]
        .join(" ").toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }
    return true;
  });
}

function render() {
  const sorted = [...releases].sort((a, b) => a.releaseSort.localeCompare(b.releaseSort));
  document.getElementById("hero").innerHTML = heroHtml(sorted[0]);

  const dbCount = releases.filter((r) => r.franchise === "Dragon Ball").length;
  const krCount = releases.filter((r) => r.franchise === "Kamen Rider").length;
  const cardCount = releases.filter((r) => r.category === "Cards").length;
  const stickerCount = releases.filter((r) => r.category === "Stickers").length;
  document.getElementById("stats").innerHTML = `
    <span class="stat"><b>${releases.length}</b> tracked releases</span>
    <span class="stat"><b>${dbCount}</b> Dragon Ball</span>
    <span class="stat"><b>${krCount}</b> Kamen Rider</span>
    <span class="stat"><b>${cardCount}</b> card releases</span>
    <span class="stat"><b>${stickerCount}</b> sticker releases</span>`;

  const watched = releases.filter((r) => (marks[r.id] || []).length).length;
  document.getElementById("watch-count").textContent = watched;

  const visible = visibleReleases()
    .sort((a, b) => a.releaseSort.localeCompare(b.releaseSort));
  const groups = new Map();
  for (const release of visible) {
    const label = monthLabel(release.releaseSort);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(release);
  }
  document.getElementById("timeline").innerHTML = [...groups.entries()]
    .map(([label, items]) => `
      <h2 class="month-heading">${escapeHtml(label)}</h2>
      <div class="grid">${items.map(cardHtml).join("")}</div>`)
    .join("");
  document.getElementById("empty").hidden = visible.length > 0;
}

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    button.classList.add("is-active");
    activeFilter = button.dataset.filter;
    render();
  });
});

document.getElementById("search").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  render();
});

document.addEventListener("click", (event) => {
  const button = event.target.closest(".mark-btn");
  if (!button) return;
  const { id, mark } = button.dataset;
  const current = new Set(marks[id] || []);
  if (current.has(mark)) current.delete(mark); else current.add(mark);
  marks[id] = [...current];
  saveMarks();
  render();
});

fetch("data/releases.json")
  .then((response) => {
    if (!response.ok) throw new Error("Failed to load release data");
    return response.json();
  })
  .then((data) => {
    releases = data.releases;
    document.getElementById("updated").textContent =
      `Last updated ${data.lastUpdated}. ${data.note}`;
    render();
  })
  .catch(() => {
    document.getElementById("timeline").innerHTML =
      '<p class="empty">Could not load release data. If you opened this file directly, run a local server instead (see README).</p>';
  });
