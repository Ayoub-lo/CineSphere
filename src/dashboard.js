const sideBar = document.querySelector(".sidebar");
const toggleBtn = document.querySelector(".menu-toggle");
const overlay = document.querySelector(".sidebar-overlay");
const icon = document.getElementById("bar");

toggleBtn.addEventListener("click", () => {
  sideBar.classList.toggle("show");
  overlay.classList.toggle("show");
  icon.classList.toggle("fa-x");
});

overlay.onclick = () => {
  sideBar.classList.remove("show");
  overlay.classList.remove("show");
  icon.classList.toggle("fa-x");
};

// window.addEventListener("click", (e) => {
//     if (e.target.className !== "sidebar " && sideBar.classList.contains("show")) {
//   sideBar.classList.remove("show");
//     }
// });
