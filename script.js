/* ================= STICKY HEADER ================= */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("sticky", window.scrollY > 50);
});

/* ================= SMOOTH SCROLL ================= */

const navLinks = document.querySelectorAll(".navlist a");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth"
      });
    }

    // close mobile menu
    navlist.classList.remove("open");
  });
});

/* ================= ACTIVE MENU ON SCROLL ================= */

const sections = document.querySelectorAll("section");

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
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* ================= MOBILE MENU TOGGLE ================= */

const menuIcon = document.querySelector("#menu-icon");
const navlist = document.querySelector(".navlist");

menuIcon.addEventListener("click", () => {
  navlist.classList.toggle("open");
});
menuIcon.addEventListener("click", () => {
  navlist.classList.toggle("open");
  menuIcon.classList.toggle("active");
});
