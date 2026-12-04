/* =========================================
   BANGLADESH TOP 1
   ADMIN DASHBOARD SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  initializeAdminIcons();
  initializeAdminNavigation();
  initializeAdminScroll();

});


/* =========================================
   INITIALIZE ICONS
========================================= */

function initializeAdminIcons() {

  if (window.lucide) {
    lucide.createIcons();
  }

}


/* =========================================
   ADMIN NAVIGATION
========================================= */

function initializeAdminNavigation() {

  const navLinks = document.querySelectorAll(".admin-nav-link");

  if (!navLinks.length) return;

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      navLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

    });

  });

}


/* =========================================
   ACTIVE SECTION ON SCROLL
========================================= */

function initializeAdminScroll() {

  const sections = document.querySelectorAll(
    ".admin-content > section[id]"
  );

  const navLinks = document.querySelectorAll(".admin-nav-link");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

      const sectionTop = section.offsetTop;

      if (window.scrollY >= sectionTop - 180) {
        currentSection = section.id;
      }

    });

    navLinks.forEach(link => {

      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }

    });

  });

}


/* =========================================
   ADMIN NOTIFICATION
========================================= */

function showAdminNotification(message) {

  let notification = document.getElementById("adminNotification");

  if (!notification) {

    notification = document.createElement("div");

    notification.id = "adminNotification";
    notification.className = "admin-notification";

    document.body.appendChild(notification);

  }

  notification.textContent = message;

  notification.classList.add("show");

  window.setTimeout(() => {

    notification.classList.remove("show");

  }, 3000);

}


/* =========================================
   ADMIN SYSTEM STATUS
========================================= */

const ADMIN_SYSTEM = {
  name: "BANGLADESH TOP 1",
  version: "1.0.0",
  status: "INITIALIZING"
};

console.log(
  `${ADMIN_SYSTEM.name} Admin Dashboard Loaded - Version ${ADMIN_SYSTEM.version}`
);
