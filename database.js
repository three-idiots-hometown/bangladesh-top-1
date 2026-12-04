/* =========================================
   BANGLADESH TOP 1
   CENTRAL DATABASE
========================================= */

const BT1_DATABASE = {

  team: {
    name: "BANGLADESH TOP 1",
    country: "Bangladesh",
    game: "Free Fire",
    owner: "RAAD"
  },


  players: [
    {
      id: "mehedi-prime",
      name: "MEHEDI PRIME",
      role: "Sniper",
      status: "active"
    },
    {
      id: "shovo",
      name: "SHOVO",
      role: "First Rusher",
      status: "active"
    },
    {
      id: "sajidx",
      name: "SAJIDX",
      role: "Bomber",
      status: "active"
    },
    {
      id: "shahrin-x",
      name: "SHAHRIN X",
      role: "Supporter",
      status: "active"
    },
    {
      id: "raad",
      name: "RAAD",
      role: "Owner & Fifth Player",
      status: "active"
    }
  ],


  formerPlayers: [
    {
      id: "pranto",
      name: "PRANTO",
      role: "Second Rusher"
    },
    {
      id: "mahfuz",
      name: "MAHFUZ",
      role: "Supporter"
    },
    {
      id: "alif-gaming",
      name: "ALIF GAMING",
      role: "Sniper"
    }
  ],


  tournaments: [
    {
      name: "FFWS Bangladesh 2026 Fall",
      position: "11th"
    },
    {
      name: "KSA Throne of Fire 2026",
      position: "2nd"
    },
    {
      name: "KSA Fury of Legend 2026",
      position: "1st"
    },
    {
      name: "UEO Pro League Season 2",
      position: "2nd"
    },
    {
      name: "UEO Snowstorm Survival Championship S4",
      position: "1st"
    },
    {
      name: "Liquid Esports - Bhaishakhi Face Off",
      position: "3rd"
    },
    {
      name: "FFWS Bangladesh 2025",
      position: "5th"
    }
  ],


  upcomingTournaments: [
    {
      name: "FFBPL Season 5",
      status: "Preparing"
    }
  ],


  matches: [],

  achievements: [],

  media: []

};


/* =========================================
   DATABASE ACCESS FUNCTIONS
========================================= */

function getTeamInformation() {
  return BT1_DATABASE.team;
}


function getCurrentPlayers() {
  return BT1_DATABASE.players;
}


function getFormerPlayers() {
  return BT1_DATABASE.formerPlayers;
}


function getTournamentHistory() {
  return BT1_DATABASE.tournaments;
}


function getUpcomingTournaments() {
  return BT1_DATABASE.upcomingTournaments;
}


function getMatchSchedule() {
  return BT1_DATABASE.matches;
}


console.log("BT1 Central Database Loaded Successfully!");
