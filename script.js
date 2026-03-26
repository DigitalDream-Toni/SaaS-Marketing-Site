const body = document.body;
const preloader = document.getElementById("preloader");

body.classList.add("is-loading");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add("is-hidden");
    }
    body.classList.remove("is-loading");
  }, 1500);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const tags = document.querySelectorAll(".floating-tag");
const heroVisual = document.querySelector(".hero-visual");
const bookDemoBtn = document.getElementById("bookDemoBtn");
const contactModal = document.getElementById("contactModal");
const closeModalBtn = document.getElementById("closeModalBtn");

if (heroVisual) {
  heroVisual.addEventListener("mousemove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tags.forEach((tag, index) => {
      const depth = (index + 1) * 6;
      tag.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  heroVisual.addEventListener("mouseleave", () => {
    tags.forEach((tag) => {
      tag.style.transform = "translate(0, 0)";
    });
  });
}

const openModal = () => {
  if (contactModal) {
    contactModal.classList.add("is-open");
    contactModal.setAttribute("aria-hidden", "false");
  }
};

const closeModal = () => {
  if (contactModal) {
    contactModal.classList.remove("is-open");
    contactModal.setAttribute("aria-hidden", "true");
  }
};

if (bookDemoBtn) {
  bookDemoBtn.addEventListener("click", openModal);
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}

if (contactModal) {
  contactModal.addEventListener("click", (event) => {
    const target = event.target;
    if (target && target.dataset && target.dataset.close === "true") {
      closeModal();
    }
  });
}
