// script.js

// Navbar background on scroll

window.addEventListener("scroll", function(){

  const nav = document.querySelector("nav");

  if(window.scrollY > 50){
    nav.style.background = "#0f172a";
  } else {
    nav.style.background = "rgba(15,23,42,0.9)";
  }

});

// Simple animation on load

window.onload = () => {

  document.querySelector(".hero").style.opacity = "1";

};
// Highlight active section in navbar
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});