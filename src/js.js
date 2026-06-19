// list = [2, 6, 9, 8, "e"];
// function gef(a) {
//   return a * 2;
// }
// let arr = list.map(gef);
// console.log(arr);
// console.log(list);

// filterd = list.filter((e) => e % 2 === 0);
// console.log(filterd);

// fonstion filterfn()

// const loginBtns = `<div class="btn-login-form">
//             <div class="search">
//               <i class="fa-solid fa-magnifying-glass"></i>
//             </div>
//             <a href="/cinesphere-final//login.html" class="btn-login">Login</a>
//             <a href="/cinesphere-final/register.html" class="btn-register"
//               >Register</a
//             >
//           </div>`;
const navLink = document.getElementById("nav-link");
const nav = document.querySelector(".nav-links");
navLink.addEventListener("click", () => {
  nav.classList.toggle("active");
  navLink.classList.toggle("fa-x");
});

// _______________

let links = document.querySelectorAll(".link-nav-a");

window.addEventListener("click", (e) => {
  if (e.target.className === "link-nav-a") {
    links.forEach((ele) => {
      ele.classList.remove("active");
    });
    e.target.classList.add("active");
  }
});


