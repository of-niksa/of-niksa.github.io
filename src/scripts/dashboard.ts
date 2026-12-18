import type { Resource } from "../data/resources";

const dataElement = document.querySelector<HTMLScriptElement>("#resource-data");
const resources: Resource[] = dataElement?.textContent ? JSON.parse(dataElement.textContent) : [];

const grid = document.querySelector<HTMLDivElement>("#resource-grid");
const emptyState = document.querySelector<HTMLDivElement>("#empty-state");
const searchOverlay = document.querySelector<HTMLDivElement>("#search-overlay");
const globalSearch = document.querySelector<HTMLInputElement>("#global-search");
const searchResults = document.querySelector<HTMLDivElement>("#search-results");
const dialog = document.querySelector<HTMLDialogElement>("#resource-dialog");
const dialogContent = document.querySelector<HTMLDivElement>("#dialog-content");
const recentList = document.querySelector<HTMLDivElement>("#recent-list");

const readStore = (key: string): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
};

const writeStore = (key: string, value: string[]) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
};

let favorites = readStore("oph-pocketbook-favorites");
let recent = readStore("oph-pocketbook-recent").filter((id) => resources.some((item) => item.id === id));
let activeCategory = "all";
let activeView = "overview";
let selectedSearchIndex = 0;
let currentSearchResults: Resource[] = [];

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[char] || char));

const githubUrl = (file: string) =>
  "https://github.com/of-niksa/of-niksa.github.io/blob/main/templates/" +
  file.split("/").map(encodeURIComponent).join("/");

const githubImageUrl = (file: string) =>
  "https://github.com/of-niksa/of-niksa.github.io/blob/main/templates/images/" +
  file.split("/").map(encodeURIComponent).join("/");

const categoryName = (id: string) =>
  document.querySelector<HTMLElement>(`[data-category="${CSS.escape(id)}"]`)?.textContent?.trim() || id;

const resourceCard = (resource: Resource) => {
  const saved = favorites.includes(resource.id);
  return `
    <article class="resource-card" data-resource-id="${escapeHtml(resource.id)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(resource.title)}">
      <div class="resource-card-top">
        <span class="resource-type"><span class="type-dot"></span>${escapeHtml(resource.type)}</span>
        <button class="favorite-button ${saved ? "is-saved" : ""}" data-favorite="${escapeHtml(resource.id)}" aria-label="${saved ? "Remove from" : "Add to"} favorites" aria-pressed="${saved}">${saved ? "★" : "☆"}</button>
      </div>
      <div class="resource-category">${escapeHtml(categoryName(resource.category))}</div>
      <h3>${escapeHtml(resource.title)}</h3>
      <p>${escapeHtml(resource.description)}</p>
      <div class="resource-card-bottom"><span class="review-status"><span class="status-dot"></span>Review pending</span><span class="card-arrow">↗</span></div>
    </article>`;
};

const getVisibleResources = () => {
  let visible = resources;
  if (activeCategory !== "all") visible = visible.filter((item) => item.category === activeCategory);
  if (activeView === "favorites") visible = visible.filter((item) => favorites.includes(item.id));
  if (activeView === "recent") visible = visible.filter((item) => recent.includes(item.id)).sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
  return visible;
};

const renderGrid = () => {
  if (!grid || !emptyState) return;
  const visible = getVisibleResources();
  grid.innerHTML = visible.map(resourceCard).join("");
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
};

const renderRecent = () => {
  if (!recentList) return;
  const items = recent.map((id) => resources.find((item) => item.id === id)).filter((item): item is Resource => Boolean(item)).slice(0, 4);
  recentList.innerHTML = items.length ? items.map((item) => `
    <button class="compact-item" data-open-resource="${escapeHtml(item.id)}">
      <span class="compact-item-icon">▤</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(categoryName(item.category))}</small></span><span class="compact-arrow">↗</span>
    </button>`).join("") : '<div class="list-placeholder">Pages you open will appear here.</div>';
};

const recordRecent = (id: string) => {
  recent = [id, ...recent.filter((item) => item !== id)].slice(0, 8);
  writeStore("oph-pocketbook-recent", recent);
  renderRecent();
};

const openResource = (id: string) => {
  const resource = resources.find((item) => item.id === id);
  if (!resource || !dialog || !dialogContent) return;
  recordRecent(id);
  dialogContent.innerHTML = `
    <div class="dialog-eyebrow">LIBRARY RESOURCE <span>•</span> ${escapeHtml(categoryName(resource.category))}</div>
    <h2>${escapeHtml(resource.title)}</h2>
    <p class="dialog-description">${escapeHtml(resource.description)}</p>
    <div class="migration-notice"><strong>Migration status: pending</strong><p>This is an index entry for an existing file. Its clinical content has not yet been converted into the new structured format or reviewed as part of this rebuild.</p></div>
    <div class="dialog-meta"><span>Original file</span><strong>${escapeHtml(resource.file)}</strong></div>
    ${resource.image ? `<a class="reference-image-link" href="${githubImageUrl(resource.image)}" target="_blank" rel="noopener noreferrer"><img class="reference-image" src="https://raw.githubusercontent.com/of-niksa/of-niksa.github.io/main/templates/images/${resource.image.split("/").map(encodeURIComponent).join("/")}" alt="${escapeHtml(resource.title)} reference chart" loading="lazy" /><span>Open full-size reference image ↗</span></a>` : ""}
    <div class="dialog-actions">
      <a class="primary-action" href="${githubUrl(resource.file)}" target="_blank" rel="noopener noreferrer">Open original note <span>↗</span></a>
      <button class="secondary-action" data-dialog-favorite="${escapeHtml(resource.id)}">${favorites.includes(resource.id) ? "★ Saved to favorites" : "☆ Save to favorites"}</button>
    </div>
    <div class="dialog-tags">${resource.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>`;
  dialog.showModal();
};

const toggleFavorite = (id: string) => {
  favorites = favorites.includes(id) ? favorites.filter((item) => item !== id) : [id, ...favorites];
  writeStore("oph-pocketbook-favorites", favorites);
  renderGrid();
  renderRecent();
  if (activeView === "favorites") updateHeading();
};

const updateHeading = () => {
  const heading = document.querySelector<HTMLElement>("#resource-heading");
  const crumb = document.querySelector<HTMLElement>("#breadcrumb-current");
  if (heading) heading.textContent = activeView === "favorites" ? "Your favorites" : activeView === "recent" ? "Recently viewed" : activeCategory !== "all" ? categoryName(activeCategory) : "Existing resources";
  if (crumb) crumb.textContent = activeView === "favorites" ? "Favorites" : activeView === "recent" ? "Recently viewed" : activeCategory !== "all" ? categoryName(activeCategory) : activeView === "all" ? "All resources" : "Overview";
};

const applyView = (view: string) => {
  activeView = view;
  activeCategory = "all";
  document.querySelectorAll<HTMLElement>("[data-view]").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.querySelectorAll<HTMLElement>("[data-category]").forEach((link) => link.classList.remove("active"));
  document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) => button.classList.toggle("active", button.dataset.filter === (view === "favorites" ? "favorites" : "all")));
  updateHeading();
  renderGrid();
  document.querySelector("#all-resources")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const runSearch = (query: string) => {
  const term = query.trim().toLowerCase();
  currentSearchResults = term ? resources.filter((item) =>
    [item.title, item.category, item.type, item.description, item.file, ...item.tags].join(" ").toLowerCase().includes(term)
  ) : [];
  selectedSearchIndex = 0;
  if (!searchResults) return;
  searchResults.innerHTML = currentSearchResults.length ? currentSearchResults.map((item, index) => `
    <button class="search-result ${index === 0 ? "selected" : ""}" data-search-id="${escapeHtml(item.id)}">
      <span class="search-result-icon">▤</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(categoryName(item.category))} · ${escapeHtml(item.type)}</small></span><kbd>↵</kbd>
    </button>`).join("") : term ? '<div class="search-placeholder">No results. Try a diagnosis, symptom or synonym.</div>' : '<div class="search-placeholder">Start typing to search your notes.</div>';
};

const openSearch = () => {
  if (!searchOverlay || !globalSearch) return;
  searchOverlay.hidden = false;
  document.body.classList.add("search-open");
  globalSearch.value = "";
  runSearch("");
  globalSearch.focus();
};

const closeSearch = () => {
  if (!searchOverlay) return;
  searchOverlay.hidden = true;
  document.body.classList.remove("search-open");
};

document.querySelector("#search-trigger")?.addEventListener("click", openSearch);
document.querySelector("#hero-search")?.addEventListener("click", openSearch);
globalSearch?.addEventListener("input", () => runSearch(globalSearch.value));

searchOverlay?.addEventListener("click", (event) => {
  if (event.target === searchOverlay) closeSearch();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape") closeSearch();
  if (searchOverlay && !searchOverlay.hidden && currentSearchResults.length) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      selectedSearchIndex = (selectedSearchIndex + (event.key === "ArrowDown" ? 1 : -1) + currentSearchResults.length) % currentSearchResults.length;
      document.querySelectorAll(".search-result").forEach((node, index) => node.classList.toggle("selected", index === selectedSearchIndex));
    }
    if (event.key === "Enter") {
      openResource(currentSearchResults[selectedSearchIndex].id);
      closeSearch();
    }
  }
});

document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => applyView(button.dataset.filter === "favorites" ? "favorites" : "all"));
});

document.querySelectorAll<HTMLElement>("[data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    applyView(link.dataset.view || "overview");
    document.querySelector("#sidebar")?.classList.remove("is-open");
  });
});

document.querySelectorAll<HTMLElement>("[data-category]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activeView = "all";
    activeCategory = link.dataset.category || "all";
    document.querySelectorAll("[data-view]").forEach((node) => node.classList.remove("active"));
    document.querySelectorAll("[data-category]").forEach((node) => node.classList.toggle("active", node === link));
    updateHeading();
    renderGrid();
    document.querySelector("#sidebar")?.classList.remove("is-open");
    document.querySelector("#all-resources")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll<HTMLButtonElement>("[data-shortcut]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.shortcut || "all";
    const link = document.querySelector<HTMLElement>(`[data-category="${CSS.escape(category)}"]`);
    link?.click();
    if (!link) applyView("all");
  });
});

grid?.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const favorite = target.closest<HTMLElement>("[data-favorite]");
  if (favorite) {
    event.stopPropagation();
    toggleFavorite(favorite.dataset.favorite || "");
    return;
  }
  const card = target.closest<HTMLElement>("[data-resource-id]");
  if (card) openResource(card.dataset.resourceId || "");
});

grid?.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement;
  if ((event.key === "Enter" || event.key === " ") && target.matches("[data-resource-id]")) {
    event.preventDefault();
    openResource(target.dataset.resourceId || "");
  }
});

searchResults?.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-search-id]");
  if (target) {
    openResource(target.dataset.searchId || "");
    closeSearch();
  }
});

dialogContent?.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-dialog-favorite]");
  if (target) {
    toggleFavorite(target.dataset.dialogFavorite || "");
    const id = target.dataset.dialogFavorite || "";
    target.textContent = favorites.includes(id) ? "★ Saved to favorites" : "☆ Save to favorites";
  }
});

document.querySelector("#dialog-close")?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#clear-filters")?.addEventListener("click", () => {
  activeView = "all";
  activeCategory = "all";
  updateHeading();
  renderGrid();
});

document.querySelector("#mobile-menu")?.addEventListener("click", () => {
  document.querySelector("#sidebar")?.classList.toggle("is-open");
});

document.querySelector("#theme-toggle")?.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark-mode");
  try { localStorage.setItem("oph-pocketbook-theme", document.documentElement.classList.contains("dark-mode") ? "dark" : "light"); } catch { /* ignore */ }
});

try {
  if (localStorage.getItem("oph-pocketbook-theme") === "dark") document.documentElement.classList.add("dark-mode");
} catch { /* ignore */ }

const today = document.querySelector<HTMLElement>("#today-date");
if (today) today.textContent = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());

renderGrid();
renderRecent();
