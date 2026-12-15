
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");


if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {
        const menuIsOpen = navLinks.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", menuIsOpen);
        menuButton.setAttribute(
            "aria-label",
            menuIsOpen ? "Sulje valikko" : "Avaa valikko"
        );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Avaa valikko");
        });
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
            navLinks.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Avaa valikko");
            menuButton.focus();
        }
    });
}
