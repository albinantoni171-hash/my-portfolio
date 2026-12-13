
// FOUNDMORTAL - MAIN INTERACTIONS

const navbar = document.querySelector("#navbar");

// Navbar scroll effect
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
        navbar.style.background = "rgba(23, 16, 28, 0.96)";
    } else {
        navbar.classList.remove("scrolled");
        navbar.style.background = "rgba(23, 16, 28, 0.35)";
    }
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.querySelector("#mainNav");

        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

console.log("FOUNDMORTAL INITIALIZED.");
