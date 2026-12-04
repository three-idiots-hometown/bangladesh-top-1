
/* =========================================
   BANGLADESH TOP 1
   TOURNAMENT MANAGEMENT SYSTEM
========================================= */


/* =========================================
   TOURNAMENT DATABASE
========================================= */

const tournamentData = [
  {
    name: "FFWS BANGLADESH 2026 FALL",
    result: "11TH PLACE",
    status: "Completed"
  },
  {
    name: "KSA THRONE OF FIRE 2026",
    result: "2ND PLACE",
    status: "Completed"
  },
  {
    name: "KSA FURY OF LEGEND 2026",
    result: "1ST PLACE",
    status: "Completed"
  },
  {
    name: "UEO PRO LEAGUE SEASON 2",
    result: "2ND PLACE",
    status: "Completed"
  },
  {
    name: "UEO SNOWSTORM SURVIVAL CHAMPIONSHIP S4",
    result: "1ST PLACE",
    status: "Completed"
  },
  {
    name: "LIQUID ESPORTS - BHAISHAKHI FACE OFF",
    result: "3RD PLACE",
    status: "Completed"
  },
  {
    name: "FFWS BANGLADESH 2025",
    result: "5TH PLACE",
    status: "Completed"
  }
];


/* =========================================
   DAILY MATCH SCHEDULE
========================================= */

const dailyMatches = [];


/* =========================================
   DISPLAY DAILY MATCHES
========================================= */

function displayDailySchedule() {

  const scheduleContainer = document.getElementById("dailySchedule");

  if (!scheduleContainer) return;

  if (dailyMatches.length === 0) {

    scheduleContainer.innerHTML = `
      <div class="schedule-empty">
        <i data-lucide="calendar-days"></i>
        <h3>NO MATCHES ANNOUNCED</h3>
        <p>New match schedules will appear here when available.</p>
      </div>
    `;

    if (window.lucide) {
      lucide.createIcons();
    }

    return;
  }

  scheduleContainer.innerHTML = dailyMatches.map(match => `

    <div class="schedule-card">

      <div class="schedule-date">
        <i data-lucide="calendar"></i>
        <span>${escapeHTML(match.date)}</span>
      </div>

      <div class="schedule-info">
        <h3>${escapeHTML(match.tournament)}</h3>
        <p>${escapeHTML(match.opponent || "Opponent TBA")}</p>
      </div>

      <div class="schedule-time">
        <i data-lucide="clock"></i>
        <span>${escapeHTML(match.time)}</span>
      </div>

      <div class="schedule-status">
        ${escapeHTML(match.status)}
      </div>

      ${match.result ? `
        <div class="schedule-result">
          ${escapeHTML(match.result)}
        </div>
      ` : ""}

    </div>

  `).join("");

  if (window.lucide) {
    lucide.createIcons();
  }
}


/* =========================================
   SAFE TEXT OUTPUT
========================================= */

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);

}


/* =========================================
   INITIALIZE TOURNAMENT PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  displayDailySchedule();

});
