// Animasi fade-in saat scroll
const fadeElements = document.querySelectorAll('.fade-in');

function showOnScroll() {
  const windowBottom = window.innerHeight + window.scrollY;
  fadeElements.forEach(el => {
    if (el.offsetTop < windowBottom - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);

// Navbar aktif sesuai scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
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
