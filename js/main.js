const navLinks = document.querySelectorAll(".nav-link");
console.log(navLinks);

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", (e) => {
    e.target.classList.add("active");
    for (let j = 0; j < navLinks.length; j++) {
      if (navLinks[j] != e.target) navLinks[j].classList.remove("active");
    }
  });
}

// handle accordion
const accordionBtn = document.querySelector(".accordion-btn");
const secondAccordionBtn = document.querySelector(".second-accordion-btn");

const accordionContent = document.getElementById("accordion-open-body-1");
const secondAccordionContent = document.getElementById("accordion-open-body-2");

accordionBtn.addEventListener("click", () => {
  accordionContent.classList.toggle("hidden");
});
secondAccordionBtn.addEventListener("click", () => {
  secondAccordionContent.classList.toggle("hidden");
});

// handle scroll up button
const scrollUp = document.querySelector(".scroll-up");

window.addEventListener("scroll", () => {
  if (window.scrollY >= 400) {
    scrollUp.classList.remove("hidden");
  } else {
    scrollUp.classList.add("hidden");
  }
});

scrollUp.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // This provides the smooth scrolling animation
  });
});

// handling navbar

const navbar = document.querySelector("nav");
window.onscroll = () => {
  window.scrollY >= 10
    ? navbar.classList.add("fixed-nav")
    : navbar.classList.remove("fixed-nav");
};

// handle navbar on small screens
const listOfSmallScreens = document.querySelector(".nav-list-small-screens");
const toggleIcon = document.querySelector(".toggle-icon");

toggleIcon.addEventListener("click", () => {
  listOfSmallScreens.classList.toggle("hidden");
});

const navLinksSmallScreens = document.querySelectorAll(
  ".nav-list-small-screens ul .main-list-item"
);

for (let i = 0; i < navLinksSmallScreens.length; i++) {
  navLinksSmallScreens[i].addEventListener("click", () => {
    navLinksSmallScreens[i].classList.add("active-list-small-screens");
    for (let j = 0; j < navLinksSmallScreens.length; j++) {
      if (navLinksSmallScreens[j] != navLinksSmallScreens[i])
        navLinksSmallScreens[j].classList.remove("active-list-small-screens");
    }
  });
}
