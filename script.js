/* Exercice 10 - Modal */
const modal = document.getElementById("modal");

function openModal() {
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

/* Exercice 11 - Filtrage */
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  document.querySelectorAll("#productList li").forEach((item) => {
    item.style.display = item.textContent.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

/* Exercice 12 - Responsive JS */
function updateLayout() {
  const text = document.getElementById("responsiveText");
  if (window.innerWidth < 600) {
    text.textContent = "Petit écran 📱";
  } else {
    text.textContent = "Grand écran 💻";
  }
}
window.addEventListener("resize", updateLayout);
updateLayout();

/* Exercice 13 - Progress bar */
function startProgress() {
  let width = 0;
  const bar = document.getElementById("progress");
  const interval = setInterval(() => {
    if (width >= 100) clearInterval(interval);
    else {
      width++;
      bar.style.width = width + "%";
    }
  }, 20);
}

/* Exercice 14 - Drag & Drop */
const dragItem = document.getElementById("dragItem");
const dropZone = document.getElementById("dropZone");

dragItem.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text", "drag");
});

dropZone.addEventListener("dragover", (e) => e.preventDefault());

dropZone.addEventListener("drop", () => {
  dropZone.textContent = "Déposé ✔";
});

/* Exercice 15 - Thème clair / sombre */
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀ Mode clair" : "🌙 Mode sombre";
}

themeBtn.addEventListener("click", () => {
  const current = localStorage.getItem("theme") === "dark" ? "light" : "dark";
  setTheme(current);
});

setTheme(localStorage.getItem("theme") || "light");
