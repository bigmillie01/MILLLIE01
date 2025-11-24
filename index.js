const openPanel = document.getElementById("open-panel");
const sidePanel = document.getElementById("side-panel");
const closePanel = document.getElementById("close-panel");

openPanel.addEventListener("click", function (e) {
  e.preventDefault();  // stop the home.html navigation
  sidePanel.classList.add("open");
});

closePanel.addEventListener("click", function () {
  sidePanel.classList.remove("open");
});
