/* =========================================================
   Portfolio interactivity
   Feature 1: Dark / light mode toggle
   Feature 2: Contact form validation
   Feature 3: Back to top button
   ========================================================= */

/* ---------------------------------------------------------
   Feature 1: Dark / Light mode
   --------------------------------------------------------- */
const themeButton = document.getElementById("theme-toggle");

// Update the button icon, tooltip and screen-reader label
function updateThemeButton(isDark) {
    themeButton.textContent = isDark ? "☀" : "☾";
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    themeButton.title = label;
    themeButton.setAttribute("aria-label", label);
}

// Remember the visitor's choice (wrapped in try/catch in case storage is blocked)
function saveTheme(isDark) {
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (error) {
        /* storage unavailable - the toggle still works, it just isn't remembered */
    }
}

// On page load, restore the saved theme
try {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch (error) {
    /* ignore */
}
updateThemeButton(document.body.classList.contains("dark-mode"));

// On click, switch the theme
themeButton.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-mode");
    updateThemeButton(isDark);
    saveTheme(isDark);
});

/* ---------------------------------------------------------
   Feature 2: Contact form validation
   --------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formSuccess = document.getElementById("formSuccess");

// Pattern: text@text.text with no spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
}

function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
}

// Each checker returns true when the field is valid
function validateName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, nameError, "Please enter your name.");
        return false;
    }
    clearError(nameInput, nameError);
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();

    if (email === "") {
        showError(emailInput, emailError, "Email is required. Please enter your email address.");
        return false;
    }
    if (!emailPattern.test(email)) {
        showError(emailInput, emailError, "Invalid email. Use a format like name@example.com.");
        return false;
    }
    clearError(emailInput, emailError);
    return true;
}

function validateMessage() {
    if (messageInput.value.trim() === "") {
        showError(messageInput, messageError, "Please write a message.");
        return false;
    }
    clearError(messageInput, messageError);
    return true;
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page from reloading
    formSuccess.textContent = "";

    // Run every check (not short-circuited) so all errors show at once
    const nameOk = validateName();
    const emailOk = validateEmail();
    const messageOk = validateMessage();

    if (nameOk && emailOk && messageOk) {
        formSuccess.textContent = "Thank you, " + nameInput.value.trim() +
    "! Your details have been validated successfully.";
        contactForm.reset();
    }
});

// Re-check a field as soon as the user leaves it, and clear errors while typing
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
messageInput.addEventListener("blur", validateMessage);

[
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError]
].forEach(function (pair) {
    pair[0].addEventListener("input", function () {
        if (pair[0].classList.contains("input-error")) {
            clearError(pair[0], pair[1]);
        }
    });
});

/* ---------------------------------------------------------
   Feature 3: Back to top button
   --------------------------------------------------------- */
const backToTopButton = document.getElementById("back-to-top");
const SCROLL_THRESHOLD = 300; // pixels scrolled before the button appears

function toggleBackToTop() {
    if (window.scrollY > SCROLL_THRESHOLD) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
}

window.addEventListener("scroll", toggleBackToTop);
toggleBackToTop(); // handle pages reloaded part-way down

backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
