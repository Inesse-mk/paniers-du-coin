// Menu mobile : le bouton affiche ou cache le menu
const boutonMenu = document.querySelector("#bouton-menu");
const menu = document.querySelector("#menu");

boutonMenu.addEventListener("click", () => {
  const cache = menu.classList.toggle("hidden");
  boutonMenu.setAttribute("aria-expanded", !cache);
});

// Bascule de thème : on change data-theme, le CSS fait le reste
const boutonTheme = document.querySelector("#bouton-theme");
const racine = document.documentElement;
boutonTheme.setAttribute("aria-pressed", racine.dataset.theme === "dark");

boutonTheme.addEventListener("click", () => {
  const theme = racine.dataset.theme === "dark" ? "light" : "dark";
  racine.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  boutonTheme.setAttribute("aria-pressed", theme === "dark");
});

// Impression : ce bouton n'existe que sur la fiche d'un événement
document.querySelector("#bouton-imprimer")?.addEventListener("click", () => window.print());
