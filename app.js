document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector("[data-menu-toggle]");
  var sidebar = document.querySelector(".sidebar");
  if (!toggle || !sidebar) return;
  toggle.addEventListener("click", function () {
    var isOpen = sidebar.classList.toggle("open");
    toggle.textContent = isOpen ? "fermer" : "menu";
  });
});