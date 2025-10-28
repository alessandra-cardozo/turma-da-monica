const FALAS = {
  "Mônica": "Sou a Mônica! Cuidado com o meu Sansão! 🐰",
  "Cebolinha": "Plano infalível número 325 está em ação! 💡",
  "Cascão": "Água? Tô fora! 😂",
  "Magali": "Hmmm... que fome! 🍉"
};

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
    toggleBtn.textContent = "🌞";
  } else {
    body.classList.remove("dark");
    toggleBtn.textContent = "🌙";
  }
  localStorage.setItem("theme", theme);
}

(function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
})();

toggleBtn.addEventListener("click", () => {
  const isDark = body.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
});

let activeTooltip = null;

function showTooltipForElement(element, text, duration = 3800) {
  if (activeTooltip) activeTooltip.remove();

  const tooltip = document.createElement("div");
  tooltip.className = "injected-tooltip";
  tooltip.textContent = text;
  document.body.appendChild(tooltip);

  const rect = element.getBoundingClientRect();
  const top = rect.top - tooltip.offsetHeight - 10;
  const left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;

  tooltip.style.top = `${Math.max(40, top)}px`;
  tooltip.style.left = `${Math.max(10, left)}px`;

  activeTooltip = tooltip;

  setTimeout(() => {
    tooltip.style.opacity = "0";
    setTimeout(() => tooltip.remove(), 400);
  }, duration);
}

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    const name = card.querySelector("h2").textContent;
    const fala = FALAS[name];
    showTooltipForElement(card, fala);

    if (name === "Cebolinha") {
      const img = card.querySelector("img");
      img.classList.add("temp-piscar");
      setTimeout(() => img.classList.remove("temp-piscar"), 1200);
    }
  });
});
