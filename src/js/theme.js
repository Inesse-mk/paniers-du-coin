// Chargé dans le <head> pour éviter un flash blanc avant l'affichage.
// Le choix enregistré passe d'abord, sinon on suit le réglage du système.
const systemeSombre = matchMedia("(prefers-color-scheme: dark)").matches;
const themeInitial = localStorage.getItem("theme") ?? (systemeSombre ? "dark" : "light");
document.documentElement.dataset.theme = themeInitial;
