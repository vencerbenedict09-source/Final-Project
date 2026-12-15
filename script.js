// Open and close the navigation menu on small screens.
const menuButton = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");

if (menuButton && siteNavigation) {
    menuButton.addEventListener("click", function () {
        const menuIsOpen = siteNavigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", menuIsOpen);
    });
}

// Keep the footer year current without requiring edits each year.
const yearLabels = document.querySelectorAll(".current-year");
yearLabels.forEach(function (label) {
    label.textContent = new Date().getFullYear();
});

// These examples only run on the JavaScript Cheat Sheet page when its controls exist.
const greetingButton = document.querySelector("#greeting-button");
const nameInput = document.querySelector("#greeting-name");
const greetingOutput = document.querySelector("#greeting-output");

if (greetingButton && nameInput && greetingOutput) {
    // Show a greeting using the visitor's name, or a simple default when blank.
    greetingButton.addEventListener("click", function () {
        const visitorName = nameInput.value.trim();

        if (visitorName === "") {
            greetingOutput.textContent = "Hello! Add your name to personalize the greeting.";
        } else {
            greetingOutput.textContent = "Hello, " + visitorName + "!";
        }
    });
}

const scoreButton = document.querySelector("#score-button");
const scoreInput = document.querySelector("#score-input");
const scoreOutput = document.querySelector("#score-output");

if (scoreButton && scoreInput && scoreOutput) {
    // Check the entered number and use a beginner-level if/else condition.
    scoreButton.addEventListener("click", function () {
        const scoreText = scoreInput.value;
        const score = Number(scoreText);

        if (scoreText === "" || Number.isNaN(score) || score < 0 || score > 100) {
            scoreOutput.textContent = "Enter a valid number from 0 to 100.";
        } else if (score >= 50) {
            scoreOutput.textContent = "A score of " + score + " passes.";
        } else {
            scoreOutput.textContent = "A score of " + score + " needs more practice.";
        }
    });
}

// Roll the logo when the page loads and repeat after a short pause.
const portfolioLogo = document.querySelector(".wordmark");
const reducedMotionSetting = window.matchMedia("(prefers-reduced-motion: reduce)");

if (portfolioLogo && !reducedMotionSetting.matches) {
    // The CSS animation removes its class when it finishes so it can run again.
    portfolioLogo.addEventListener("animationend", function () {
        portfolioLogo.classList.remove("rolling");
    });

    // Start once right away, then repeat every four seconds.
    portfolioLogo.classList.add("rolling");
    window.setInterval(function () {
        portfolioLogo.classList.add("rolling");
    }, 4000);
}
