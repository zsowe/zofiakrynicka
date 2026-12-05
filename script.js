/*
  ZSOWE artwork archive.
  Replace each sample object's title, category, year and imagePath with your own.
  Put image files in /assets and use paths such as "assets/my-painting.jpg".
*/
const artworks = [
  { id: "01", title: "Untitled I", category: "painting", year: "2026", medium: "Artwork details to be added", visual: "visual-01", imagePath: "" },
  { id: "02", title: "Untitled II", category: "painting", year: "2026", medium: "Artwork details to be added", visual: "visual-02", imagePath: "" },
  { id: "03", title: "Study I", category: "study", year: "2026", medium: "Artwork details to be added", visual: "visual-03", imagePath: "" },
  { id: "04", title: "Study II", category: "study", year: "2026", medium: "Artwork details to be added", visual: "visual-04", imagePath: "" },
  { id: "05", title: "Untitled III", category: "other", year: "2026", medium: "Artwork details to be added", visual: "visual-05", imagePath: "" },
  { id: "06", title: "Untitled IV", category: "other", year: "2026", medium: "Artwork details to be added", visual: "visual-06", imagePath: "" }
];

const grid = document.querySelector("#art-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
let visibleArtworks = [...artworks];
let currentIndex = 0;

function visualMarkup(item) {
  if (item.imagePath) {
    return `<img class="artwork-placeholder" src="${item.imagePath}" alt="${escapeHtml(item.title)}" loading="lazy" style="object-fit:cover">`;
  }
  return `<div class="artwork-placeholder ${item.visual}" aria-label="Temporary artwork placeholder"></div>`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}
function renderArtworks(filter = "all") {
  visibleArtworks = artworks.filter(item => filter === "all" || item.category === filter);
  grid.innerHTML = visibleArtworks.map((item, index) => `
    <article class="art-card" tabindex="0" role="button" aria-label="View ${escapeHtml(item.title)}" data-index="${index}">
      <div class="art-visual">${visualMarkup(item)}</div>
      <div class="art-meta">
        <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.category.toUpperCase())} / ${escapeHtml(item.year)}</p></div>
        <span class="art-number">NO. ${item.id}</span>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".art-card").forEach(card => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.index)));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(Number(card.dataset.index));
      }
    });
  });
  const count = document.querySelector('[data-filter="all"] span');
  if (count) count.textContent = String(artworks.length).padStart(2, "0");
}
function openLightbox(index) {
  currentIndex = index;
  const item = visibleArtworks[currentIndex];
  lightboxImage.innerHTML = visualMarkup(item);
  document.querySelector("#lightbox-title").textContent = item.title;
  document.querySelector("#lightbox-category").textContent = `${item.category.toUpperCase()} / ${item.year}`;
  document.querySelector("#lightbox-meta").textContent = item.medium;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function moveLightbox(direction) {
  currentIndex = (currentIndex + direction + visibleArtworks.length) % visibleArtworks.length;
  openLightbox(currentIndex);
}
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderArtworks(button.dataset.filter);
  });
});
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
renderArtworks();
