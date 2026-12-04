/* =========================================
   BANGLADESH TOP 1
   PLAYER DATABASE & PROFILE SYSTEM
========================================= */

const players = [
  {
    id: "shovo",
    name: "SHOVO",
    role: "First Rusher",
    status: "Active",
    type: "Main Squad",
    image: "assets/images/players/shovo.png",
    about: "SHOVO is a member of the BANGLADESH TOP 1 squad. He plays the First Rusher role and contributes to the team's gameplay.",
    achievements: "Individual and team achievements will be updated here.",
    journey: "SHOVO joined the team's esports journey as its First Rusher."
  },
  {
    id: "sajidx",
    name: "SAJIDX",
    role: "Bomber",
    status: "Active",
    type: "Main Squad",
    image: "assets/images/players/sajidx.png",
    about: "SAJIDX is a member of BANGLADESH TOP 1 and plays the Bomber role.",
    achievements: "Individual and team achievements will be updated here.",
    journey: "SAJIDX joined the current squad as the Bomber."
  },
  {
    id: "shahrin-x",
    name: "SHAHRIN X",
    role: "Supporter",
    status: "Active",
    type: "Main Squad",
    image: "assets/images/players/shahrin-x.png",
    about: "SHAHRIN X is a member of BANGLADESH TOP 1 and plays the Supporter role.",
    achievements: "Individual and team achievements will be updated here.",
    journey: "SHAHRIN X joined the current squad as a Supporter."
  },
  {
    id: "mehedi-prime",
    name: "MEHEDI PRIME",
    role: "Sniper",
    status: "Active",
    type: "Main Squad",
    image: "assets/images/players/mehedi-prime.png",
    about: "MEHEDI PRIME is a member of BANGLADESH TOP 1 and plays the Sniper role.",
    achievements: "Individual and team achievements will be updated here.",
    journey: "MEHEDI PRIME joined the squad during the team's esports journey."
  },
  {
    id: "raad",
    name: "RAAD",
    role: "Bomber / Owner",
    status: "Active",
    type: "Owner & Fifth Player",
    image: "assets/images/players/raad.png",
    about: "RAAD is the owner of BANGLADESH TOP 1. He has played an important role in supporting and leading the team.",
    achievements: "His leadership and contribution to the team's journey will be documented here.",
    journey: "RAAD has been associated with the team since its early journey and continues to support the squad."
  },
  {
    id: "pranto",
    name: "PRANTO",
    role: "Second Rusher",
    status: "Former",
    type: "Former Player",
    image: "assets/images/players/pranto.png",
    about: "PRANTO was a member of BANGLADESH TOP 1 and played the Second Rusher role.",
    achievements: "His team achievements will be updated here.",
    journey: "PRANTO was part of an earlier BANGLADESH TOP 1 squad."
  },
  {
    id: "mahfuz",
    name: "MAHFUZ",
    role: "Supporter",
    status: "Former",
    type: "Former Player",
    image: "assets/images/players/mahfuz.png",
    about: "MAHFUZ was a member of BANGLADESH TOP 1 and played the Supporter role.",
    achievements: "His team achievements will be updated here.",
    journey: "MAHFUZ was part of an earlier BANGLADESH TOP 1 squad."
  },
  {
    id: "alif-gaming",
    name: "ALIF GAMING",
    role: "Sniper",
    status: "Former",
    type: "Former Player",
    image: "assets/images/players/alif-gaming.png",
    about: "ALIF GAMING was a member of BANGLADESH TOP 1 and played the Sniper role.",
    achievements: "His team achievements will be updated here.",
    journey: "ALIF GAMING was part of an earlier version of the team."
  }
];


/* =========================================
   FIND PLAYER
========================================= */

function getPlayerById(id) {
  return players.find(player => player.id === id);
}


/* =========================================
   PLAYER PROFILE
========================================= */

function loadPlayerProfile() {
  const profileContainer = document.getElementById("playerProfile");

  if (!profileContainer) return;

  const params = new URLSearchParams(window.location.search);
  const playerId = params.get("id");

  const player = getPlayerById(playerId);

  if (!player) {
    document.getElementById("profileName").textContent = "PLAYER NOT FOUND";
    document.getElementById("profileRole").textContent =
      "The requested player profile is unavailable.";

    return;
  }

  document.title = `${player.name} | BANGLADESH TOP 1`;

  document.getElementById("profileImage").src = player.image;
  document.getElementById("profileImage").alt = player.name;

  document.getElementById("profileName").textContent = player.name;
  document.getElementById("profileRole").textContent = player.role;

  document.getElementById("profileStatus").textContent = player.status;
  document.getElementById("profileRoleInfo").textContent = player.role;
  document.getElementById("profileType").textContent = player.type;

  document.getElementById("profileAbout").textContent = player.about;
  document.getElementById("profileAchievements").textContent =
    player.achievements;

  document.getElementById("profileJourney").textContent = player.journey;
}


/* =========================================
   PLAYER DATA HELPERS
========================================= */

function getActivePlayers() {
  return players.filter(player => player.status === "Active");
}

function getFormerPlayers() {
  return players.filter(player => player.status === "Former");
}


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  loadPlayerProfile();
});
