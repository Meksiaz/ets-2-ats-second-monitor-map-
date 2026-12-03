const $ = (id) => document.getElementById(id);
const langSelect = document.createElement("button");
langSelect.id = "languageSwitch";
langSelect.className = "language-switch";
langSelect.type = "button";
langSelect.textContent = localStorage.getItem("truck-nav-language") === "en" ? "PL" : "EN";
langSelect.addEventListener("click", () => {
  const next = (localStorage.getItem("truck-nav-language") || "pl") === "pl" ? "en" : "pl";
  localStorage.setItem("truck-nav-language", next);
  location.reload();
});
document.body.appendChild(langSelect);
