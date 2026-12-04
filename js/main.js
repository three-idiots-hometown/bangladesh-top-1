

/* ==========================================
   BANGLADESH TOP 1
   MAIN JAVASCRIPT
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ======================================
       1. PRELOADER
       ====================================== */

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("loaded");

            setTimeout(function () {
                preloader.style.display = "none";
            }, 700);
        }
    }

    window.addEventListener("load", hidePreloader);

    // Fallback: prevent the loader from staying forever
    setTimeout(hidePreloader, 4000);


    /* ======================================
       2. HEADER SCROLL EFFECT
       ====================================== */

    const header = document.querySelector(".site-header");

    function handleHeaderScroll() {
        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    /* ======================================
       3. MOBILE NAVIGATION
       ====================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.querySelector(".main-nav");

    function openMenu() {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.add("active");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.setAttribute("data-lucide", "x");
        }

        refreshIcons();
    }

    function closeMenu() {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.setAttribute("data-lucide", "menu");
        }

        refreshIcons();
    }

    function toggleMenu() {
        if (!mainNav) return;

        if (mainNav.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    if (menuToggle && mainNav) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", toggleMenu);

        // Close menu after clicking a navigation link
        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            const clickedInsideNav = mainNav.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (
                mainNav.classList.contains("active") &&
                !clickedInsideNav &&
                !clickedToggle
            ) {
                closeMenu();
            }
        });

        // Close menu with Escape key
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close menu when screen becomes desktop size
        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                closeMenu();
            }
        });

    }


    /* ======================================
       4. LUCIDE ICON INITIALIZATION
       ====================================== */

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    refreshIcons();


    /* ======================================
       5. CURRENT YEAR
       ====================================== */

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    /* ======================================
       6. SMOOTH SCROLL
       ====================================== */

    const smoothLinks = document.querySelectorAll('a[href^="#"]');

    smoothLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* ======================================
       7. ACTIVE NAVIGATION LINK
       ====================================== */

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const allNavLinks = document.querySelectorAll(".main-nav a");

    allNavLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });


    /* ======================================
       8. BACK TO TOP BUTTON
       ====================================== */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                backToTop.classList.add("visible");
            } else {
                backToTop.classList.remove("visible");
            }

        }, {
            passive: true
        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ======================================
       9. CONSOLE BRANDING
       ====================================== */

    console.log(
        "%c BANGLADESH TOP 1 ",
        "background:#d71920;color:#ffffff;font-size:18px;font-weight:bold;padding:10px;"
    );

    console.log(
        "%c Official Team Website | Built for Champions ",
        "color:#999;font-size:12px;"
    );

});
