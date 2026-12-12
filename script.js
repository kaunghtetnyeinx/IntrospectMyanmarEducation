// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

// ---------------------------------------------------------------
// Language switch (English / Burmese). Burmese text is in i18n.js.
// ---------------------------------------------------------------
const LANG_KEY = "lang";
const translatable = document.querySelectorAll("[data-i18n]");
const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
const metaDescription = document.querySelector('meta[name="description"]');

// Remember the English text that is written in index.html
const english = {
  "meta.title": document.title,
  "meta.description": metaDescription.content,
};
translatable.forEach((el) => (english[el.dataset.i18n] = el.innerHTML));
placeholders.forEach((el) => (english[el.dataset.i18nPlaceholder] = el.placeholder));
Object.assign(english, TRANSLATIONS_EN);

let lang = "en";

// t("key", { n: 3 }) gives the text in the current language, with {n} filled in.
// If a key has no translation, `fallback` (or the English text) is used.
function t(key, vars = {}, fallback) {
  const text = (lang === "my" && TRANSLATIONS_MY[key]) || english[key] || fallback || key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
}

// ?lang=my in the link, then the visitor's last choice, then their browser language
function pickLanguage() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "my" || fromUrl === "en") return fromUrl;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "my" || saved === "en") return saved;
  } catch (e) { /* storage blocked */ }
  return (navigator.language || "").toLowerCase().startsWith("my") ? "my" : "en";
}

const langButton = document.getElementById("lang-toggle");

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  translatable.forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  placeholders.forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  document.title = t("meta.title");
  metaDescription.content = t("meta.description");
  menuButton.setAttribute("aria-label", t("nav.open"));

  // The button shows the language you can switch to
  langButton.textContent = lang === "my" ? "English" : "မြန်မာ";
  langButton.lang = lang === "my" ? "en" : "my";
  langButton.setAttribute("aria-label", lang === "my" ? "Switch to English" : "မြန်မာဘာသာသို့ ပြောင်းရန်");

  // Tells you which language the visitor used when they sent the form
  document.getElementById("form-language").value = lang === "my" ? "Burmese" : "English";

  renderPartners();
  renderStudents();
}

langButton.addEventListener("click", () => {
  setLanguage(lang === "my" ? "en" : "my");
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage blocked */ }
  // Drop any ?lang= from the address so it doesn't override the new choice
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }
});

// Safe text helper
function esc(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

function initials(name) {
  return name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

// Partner universities (edit data.js)
function renderPartners() {
  document.getElementById("partner-list").innerHTML = PARTNERS.map(
    (p) => `
    <article class="card partner">
      <div class="logo" data-initials="${esc(initials(p.name))}">${
        p.logo
          ? `<img src="${esc(p.logo)}" alt="${esc(p.name)} logo" loading="lazy">`
          : esc(initials(p.name))
      }</div>
      <div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.location)}${p.type ? " · " + esc(t("type." + p.type, {}, p.type)) : ""}</p>
      </div>
    </article>`
  ).join("");

  // If a logo image is missing, show the university's initials instead
  document.querySelectorAll("#partner-list .logo img").forEach((img) => {
    img.addEventListener("error", () => {
      const box = img.parentElement;
      box.textContent = box.dataset.initials;
    });
  });
}

// Students we've helped (edit data.js) - sorted, biggest group first
const groups = [...STUDENTS].sort((a, b) => b.students.length - a.students.length);
const total = groups.reduce((sum, g) => sum + g.students.length, 0);
const logoFor = (uni) => (PARTNERS.find((p) => p.name === uni) || {}).logo || "";
const plural = (n) => t("students.count", { n, s: n === 1 ? "" : "s" });

// Icon chart: one person icon per student, one row per university
const PERSON_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z"/></svg>';

function renderStudents() {
  document.getElementById("student-total").textContent = total;
  document.getElementById("student-unis").textContent = groups.length;

  document.getElementById("student-chart").innerHTML = groups.map((g) => {
    const n = g.students.length;
    const logo = logoFor(g.university);
    // Each row opens (tap/click) to list that university's students
    return `
    <details class="icon-row">
      <summary>
        <span class="icon-row-uni" title="${esc(g.university)}">
          ${logo ? `<img src="${esc(logo)}" alt="${esc(g.university)}" loading="lazy">` : ""}
          <span>${esc(g.short)}</span>
        </span>
        <span class="people" aria-label="${esc(plural(n))}">
          ${g.students.map((s) => `<span class="person" data-name="${esc(s)}">${PERSON_ICON}</span>`).join("")}
          <span class="people-count">${n}</span>
        </span>
        <span class="row-toggle" aria-hidden="true"></span>
      </summary>
      <ul class="names">${g.students.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </details>`;
  }).join("");
}

setLanguage(pickLanguage());

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Enquiry form: sent to Formspree, which emails it to introspectmyanmar@gmail.com
const CONTACT_EMAIL = "introspectmyanmar@gmail.com";
const form = document.getElementById("enquiry-form");
const note = document.getElementById("form-note");
const submitButton = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  submitButton.textContent = t("form.sending");
  note.className = "form-note";
  note.textContent = "";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Formspree ${response.status}`);
    form.reset();
    note.textContent = t("form.success");
  } catch (error) {
    note.className = "form-note form-error";
    note.innerHTML = t("form.error", {
      email: `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`,
    });
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("form.submit");
  }
});
