
// NOIRE — WEBSITE FUNCTIONALITY

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Shopping bag
let cartCount = 0;

const cartDisplay = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".add-button");

addButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartDisplay.textContent = cartCount;

    const originalText = button.textContent;

    button.textContent = "ADDED TO BAG ✓";

    setTimeout(() => {
      button.textContent = originalText;
    }, 1200);
  });
});

// Newsletter form
const newsletterForm =
  document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const message =
    document.getElementById("newsletterMessage");

  if (email.trim() !== "") {
    message.textContent =
      "Thank you for joining the NOIRÉ community!";

    newsletterForm.reset();
  }
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();
