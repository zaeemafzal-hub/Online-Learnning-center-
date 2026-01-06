// module.exports = {
//   darkMode: 'class', // important for theme toggle
//   content: ["./*.html"],
//   theme: { extend: {} },
//   plugins: [],
// }

//   const themeToggle = document.getElementById("themeToggle");
//   themeToggle.addEventListener("click", () => {
//     document.body.classList.toggle("dark");
//     // optional: save preference
//     if (document.body.classList.contains("dark")) {
//       localStorage.setItem("theme", "dark");
//       themeToggle.innerHTML = "☀️";
//     } else {
//       localStorage.setItem("theme", "light");
//       themeToggle.innerHTML = "🌙";
//     }
//   });

//   // Load saved theme
//   if (localStorage.getItem("theme") === "dark") {
//     document.body.classList.add("dark");
//     themeToggle.innerHTML = "☀️";
//   }

//   // Sidebar Toggle
//   const sidebarToggle = document.getElementById("sidebarToggle");
//   const sidebar = document.querySelector(".sidebar");

//   sidebarToggle.addEventListener("click", () => {
//     sidebar.classList.toggle("hidden");
//   });

const Sidebar = document.querySelector('#Sidebar');
const toggle = document.querySelector('#Toggle');
const Toggle = document.querySelector('#Toggle1');

const togglesidebar = (e) => {
  Sidebar.classList.toggle('hidden');
};

toggle.addEventListener('click', togglesidebar);
Toggle.addEventListener('click', togglesidebar);
