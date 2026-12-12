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
      <p>${esc(p.location)}${p.type ? " · " + esc(p.type) : ""}</p>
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

// Students we've helped (edit data.js) - sorted, biggest group first
const groups = [...STUDENTS].sort((a, b) => b.students.length - a.students.length);
const total = groups.reduce((sum, g) => sum + g.students.length, 0);
const logoFor = (uni) => (PARTNERS.find((p) => p.name === uni) || {}).logo || "";
const plural = (n) => `${n} student${n === 1 ? "" : "s"}`;

document.getElementById("student-total").textContent = total;
document.getElementById("student-unis").textContent = groups.length;

// Icon chart: one person icon per student, one row per university
const PERSON_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z"/></svg>';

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
      <span class="people" aria-label="${plural(n)}">
        ${g.students.map((s) => `<span class="person" data-name="${esc(s)}">${PERSON_ICON}</span>`).join("")}
        <span class="people-count">${n}</span>
      </span>
      <span class="row-toggle" aria-hidden="true"></span>
    </summary>
    <ul class="names">${g.students.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </details>`;
}).join("");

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
  submitButton.textContent = "Sending…";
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
    note.textContent = "Thank you! Your enquiry has been sent. We'll get back to you soon.";
  } catch (error) {
    note.className = "form-note form-error";
    note.innerHTML =
      `Sorry, your enquiry couldn't be sent. Please try again, or email us at ` +
      `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Enquiry";
  }
});
