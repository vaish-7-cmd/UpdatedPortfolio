/* =========================
   GLOBAL SELECTORS
========================= */
const body = document.body;
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

const form = document.querySelector(".contact-form");
const nameInput = form.querySelector('input[type="text"]');
const emailInput = form.querySelector('input[type="email"]');
const messageInput = form.querySelector("textarea");

/* =========================
   REUSABLE FUNCTIONS
========================= */

// Show error message
function showError(input, message) {
  let error = input.nextElementSibling;
  if (!error || !error.classList.contains("error")) {
    error = document.createElement("small");
    error.classList.add("error");
    input.after(error);
  }
  error.textContent = message;
  input.style.borderColor = "#ff6f91";
}

// Clear error message
function clearError(input) {
  const error = input.nextElementSibling;
  if (error && error.classList.contains("error")) {
    error.textContent = "";
  }
  input.style.borderColor = "#ccc";
}

// Email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =========================
   FORM VALIDATION
========================= */
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // Email validation
  if (!isValidEmail(emailInput.value)) {
    showError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Message validation
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "Message must be at least 10 characters");
    isValid = false;
  } else {
    clearError(messageInput);
  }

  if (isValid) {
    alert("Message sent successfully 💌");
    form.reset();
  }
});

/* =========================
   REAL-TIME VALIDATION
========================= */
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => clearError(input));
});



/* =========================
   ACTIVE NAV ON SCROLL
========================= */
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* =========================
   INTERACTION: CARD CLICK
========================= */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.02)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

/* =========================
   TESTING CHECK
========================= */
console.log("Portfolio JavaScript loaded successfully 🚀");