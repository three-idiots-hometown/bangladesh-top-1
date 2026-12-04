/* =========================================
   BANGLADESH TOP 1
   ACHIEVEMENTS SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  if (typeof BT1_DATABASE === "undefined") {
    console.error("BT1 Database not found!");
    return;
  }

  loadAchievementStats();
  loadAchievementCards();

});


/* =========================================
   LOAD ACHIEVEMENT STATISTICS
========================================= */

function loadAchievementStats() {

  const tournaments = BT1_DATABASE.tournaments;

  const first = tournaments.filter(t => t.position === "1st").length;
  const second = tournaments.filter(t => t.position === "2nd").length;
  const third = tournaments.filter(t => t.position === "3rd").length;

  const stats = document.querySelectorAll(".achievement-stat-card h3");

  if (stats.length >= 3) {
    stats[0].textContent = String(first).padStart(2, "0");
    stats[1].textContent = String(second).padStart(2, "0");
    stats[2].textContent = String(third).padStart(2, "0");
  }

}


/* =========================================
   LOAD ACHIEVEMENT CARDS
========================================= */

function loadAchievementCards() {

  const container = document.querySelector(".achievements-grid");

  if (!container) return;

  const tournaments = BT1_DATABASE.tournaments;

  container.innerHTML = tournaments.map(tournament => {

    let category = "TOURNAMENT RESULT";
    let icon = "medal";

    if (tournament.position === "1st") {
      category = "CHAMPION";
      icon = "trophy";
    } else if (tournament.position === "2nd") {
      category = "RUNNER-UP";
      icon = "medal";
    } else if (tournament.position === "3rd") {
      category = "TOP 3";
      icon = "award";
    }

    return `
      <article class="achievement-card">

        <div class="achievement-icon">
          <i data-lucide="${icon}"></i>
        </div>

        <span class="achievement-category">
          ${escapeAchievementHTML(category)}
        </span>

        <h3>${escapeAchievementHTML(tournament.name)}</h3>

        <p>
          Recorded tournament result for BANGLADESH TOP 1.
        </p>

        <span class="achievement-position">
          ${escapeAchievementHTML(tournament.position)} PLACE
        </span>

      </article>
    `;

  }).join("");

  if (window.lucide) {
    lucide.createIcons();
  }

}


/* =========================================
   HTML SAFETY
========================================= */

function escapeAchievementHTML(value) {

  return String(value).replace(/[&<>"']/g, character => {

    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];

  });

}
