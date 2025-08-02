// start js

const burger = document.getElementById("burgerMenu");
const dropdown = document.getElementById("dropdownMenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  dropdown.classList.toggle("show");
});

// BARREFIXE

window.addEventListener("scroll", function () {
  const dropdownMenu = document.getElementById("dropdownMenu");
  if (window.scrollY > 100) {
    dropdownMenu.style.display = "flex";
  } else {
    dropdownMenu.style.display = "none";
  }
});

window.addEventListener("scroll", function () {
  const fixedDiv = document.getElementById("fixedDiv");
  if (window.scrollY > 100) {
    fixedDiv.style.display = "flex";
  } else {
    fixedDiv.style.display = "none";
  }
});

// VIDEO

const playBtn = document.querySelector(".playbtn");
const videoModal = document.getElementById("videoModal");
const closeBtn = document.getElementById("closeVideo");
const iframe = document.getElementById("vimeoPlayer");

playBtn.addEventListener("click", () => {
  videoModal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  videoModal.style.display = "none";
  // Stop la vidéo en rechargeant l’iframe
  iframe.src = iframe.src;
});
// CARROUSEL

const cards = document.querySelectorAll(".card");
let centerIndex = 0;

function updateCarousel() {
  cards.forEach((card, i) => {
    card.className = "card"; // reset classes

    let diff = (i - centerIndex + cards.length) % cards.length;
    if (diff === 0) {
      card.classList.add("center");
    } else if (diff === 1 || diff === -cards.length + 1) {
      card.classList.add("right1");
    } else if (diff === 2 || diff === -cards.length + 2) {
      card.classList.add("right2");
    } else if (diff === cards.length - 1 || diff === -1) {
      card.classList.add("left1");
    } else if (diff === cards.length - 2 || diff === -2) {
      card.classList.add("left2");
    }
  });
}

document.querySelector(".left").addEventListener("click", () => {
  centerIndex = (centerIndex - 1 + cards.length) % cards.length;
  updateCarousel();
});

document.querySelector(".right").addEventListener("click", () => {
  centerIndex = (centerIndex + 1) % cards.length;
  updateCarousel();
});

updateCarousel();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (card.classList.contains("center")) {
      const imgSrc = card.querySelector("img").src;
      lightboxImg.src = imgSrc;
      lightbox.style.display = "flex";
    }
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// Animation scroll about me  DEBUT

window.addEventListener("scroll", function () {
  const textabout = document.getElementById("animabout");
  const rect = textabout.getBoundingClientRect();
  const inView = rect.top < window.innerHeight && rect.bottom >= 0;

  if (inView) {
    textabout.classList.add("animate");
  }
});

// FIN /

// About me fade

const delayInMs = 800;

document.querySelectorAll(".texta").forEach((element) => {
  let hasAnimated = false;

  window.addEventListener("scroll", () => {
    const rect = element.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom >= 0;

    if (inView && !hasAnimated) {
      hasAnimated = true;
      setTimeout(() => {
        element.classList.add("visible");
      }, delayInMs);
    }
  });
});

// FIN FADE ABOUT

// DEBUT TEXT

document.querySelectorAll(".french").forEach((element) => {
  let hasAnimated = false;

  window.addEventListener("scroll", () => {
    const rect = element.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom >= 0;

    if (inView && !hasAnimated) {
      hasAnimated = true;
      setTimeout(() => {
        element.classList.add("visible");
      }, delayInMs);
    }
  });
});

// FIN TEXT

// traduction

const toggle = document.getElementById("langToggle");
let currentLang = "en";

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  currentLang = currentLang === "en" ? "fr" : "en";

  document.querySelectorAll("[data-en]").forEach((el) => {
    el.innerHTML = el.dataset[currentLang];
  });

  // Optionally store the language in localStorage
  localStorage.setItem("language", currentLang);
});

// On load, restore language
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("language");
  if (savedLang === "fr") {
    toggle.classList.add("active");
    currentLang = "fr";
    document.querySelectorAll("[data-en]").forEach((el) => {
      el.innerHTML = el.dataset[currentLang];
    });
  }
});

window.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length > 1) e.preventDefault();
  },
  { passive: false }
);

// Forumulaire

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.querySelector(".contact-button");
  const closeBtn = document.getElementById("close-form");
  const formContainer = document.getElementById("contact-form-container");

  openBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    formContainer.classList.add("active");
  });

  closeBtn?.addEventListener("click", () => {
    formContainer.classList.remove("active");
  });

  // Optional: click outside to close
  window.addEventListener("click", (e) => {
    if (e.target === formContainer) {
      formContainer.classList.remove("active");
    }
  });
});
