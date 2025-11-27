// ================= HEADER SCROLL =================
window.addEventListener("scroll", () => {
  const header = document.querySelector(".main-header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// ================= MOBILE MENU =================
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navbar.classList.toggle("active");
});

// Close menu when link clicked
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navbar.classList.remove("active");
  });
});

// ================= SCROLL DOWN MAIN BTN =================

const scrollBtn = document.querySelector("#scroll-hint"); 
if (scrollBtn) {
  scrollBtn.addEventListener("click", () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// ================= SCROLL UP BTN =================
const upButton = document.querySelector('.up');
window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    upButton.classList.add('visible');
    upButton.classList.remove('hidden');
  } else {
    upButton.classList.add('hidden');
    upButton.classList.remove('visible');
  }
});
upButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================= BOARD SLIDER =================
const slider = document.getElementById('boardSlider');
const forward = document.getElementById('forward');
const backword = document.getElementById('backword');

forward.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent scroll-to-about
  slider.scrollBy({ left: 300, behavior: 'smooth' });
});

backword.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent scroll-to-about
  slider.scrollBy({ left: -300, behavior: 'smooth' });
});

