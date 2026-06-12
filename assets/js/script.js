/* assets/js/script.js */
// Load project data, render cards, and handle navigation to detail page.

const projectsContainer = document.getElementById("projects-grid");
const dataUrl = "./assets/data/projects.json";

// Fetch and render project cards
async function loadProjects() {
  try {
    const res = await fetch(dataUrl);
    const projects = await res.json();
    renderCards(projects);
  } catch (e) {
    console.error("Failed to load projects:", e);
  }
}

function renderCards(projects) {
  const fragment = document.createDocumentFragment();
  projects.forEach((p) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.id = `proj-${p.id}`;
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.shortDesc}</p>
      <span class="cta">Read more →</span>
    `;
    card.addEventListener("click", () => openProject(p.id));
    fragment.appendChild(card);
  });
  projectsContainer.appendChild(fragment);
}

// Open project detail in a new window
function openProject(id) {
  const url = `project.html?id=${encodeURIComponent(id)}`;
  window.open(url, "_blank", "noopener");
}

// ---------- Project Detail Page Logic ----------
if (window.location.pathname.endsWith("project.html")) {
  document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) return;
    const res = await fetch(dataUrl);
    const projects = await res.json();
    const proj = projects.find((p) => p.id === id);
    if (!proj) return;
    renderProjectDetail(proj);
  });
}

function renderProjectDetail(proj) {
  const container = document.querySelector(".project-detail");
  if (!container) return;
  container.innerHTML = `
    <h1>${proj.title}</h1>
    <p>${proj.longDesc}</p>
    ${renderCarousel(proj.images)}
    ${proj.videoUrl ? `<div class="video-wrapper"><iframe src="${proj.videoUrl}" frameborder="0" allowfullscreen></iframe></div>` : ""}
    <ul>${proj.details.map((d) => `<li>${d}</li>`).join("")}</ul>
    <a href="index.html" class="back-link">← Back to portfolio</a>
  `;
  initCarousel();
}

function renderCarousel(images = []) {
  if (!images.length) return "";
  const imgTags = images
    .map(
      (src, i) =>
        `<img src="${src}" class="carousel-img" style="opacity:${i === 0 ? 1 : 0};" data-index="${i}">`,
    )
    .join("");
  return `
    <div class="carousel">
      ${imgTags}
      <button class="nav-btn prev">&#9664;</button>
      <button class="nav-btn next">&#9654;</button>
    </div>
  `;
}

function initCarousel() {
  const carousel = document.querySelector(".carousel");
  if (!carousel) return;
  const imgs = carousel.querySelectorAll(".carousel-img");
  let idx = 0;
  const show = (i) => {
    imgs.forEach((img, j) => (img.style.opacity = j === i ? "1" : "0"));
  };
  carousel.querySelector(".prev").addEventListener("click", () => {
    idx = (idx - 1 + imgs.length) % imgs.length;
    show(idx);
  });
  carousel.querySelector(".next").addEventListener("click", () => {
    idx = (idx + 1) % imgs.length;
    show(idx);
  });
}

// Initialise on home page
if (!window.location.pathname.endsWith("project.html")) {
  document.addEventListener("DOMContentLoaded", loadProjects);
}
