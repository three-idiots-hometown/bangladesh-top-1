/* =========================================
   BANGLADESH TOP 1
   MEDIA GALLERY SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const filterButtons = document.querySelectorAll(".media-filter-btn");
  const mediaCards = document.querySelectorAll(".media-card");

  if (!filterButtons.length || !mediaCards.length) return;

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedFilter = button.dataset.filter;

      // Update active button
      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      // Filter gallery items
      mediaCards.forEach(card => {

        const category = card.dataset.category;

        if (
          selectedFilter === "all" ||
          category === selectedFilter
        ) {

          card.style.display = "";

          card.classList.remove("media-hidden");

        } else {

          card.style.display = "none";

          card.classList.add("media-hidden");

        }

      });

    });

  });

});
