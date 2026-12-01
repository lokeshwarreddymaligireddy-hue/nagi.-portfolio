
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");

            // Update menu button accessibility state
            const isOpen = navbar.classList.contains("active");
            menuBtn.setAttribute("aria-expanded", isOpen);
        });
    }

    // CLOSE MOBILE MENU AFTER CLICKING A LINK
    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navbar) {
                navbar.classList.remove("active");
            }

            if (menuBtn) {
                menuBtn.setAttribute("aria-expanded", "false");
            }
        });
    });

    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {
        let currentSection = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

    // REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section-title, .about-content, .education-card, .skill-card, .project-card, .interest-card, .goal-slide, .vision-slide, .contact-content"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries, observerInstance) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    // PROFILE IMAGE CHECK
    const profilePic = document.querySelector(".profile-pic");

    if (profilePic) {
        profilePic.addEventListener("error", function () {
            console.error(
                "Profile image not found. Check the filename: nagi-profile.jpeg"
            );
        });
    }

    // AUTOMATIC FOOTER YEAR
    const yearElements = document.querySelectorAll(".footer-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
