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
