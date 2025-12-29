const footballTeam = {
  team: "Barcelona",
  year: 2019,
  headCoach: "velverde",
  players: [
    { name: "stergen", position: "goalkeeper", isCaptain: false },
    { name: "Pique", position: "defender", isCaptain: false },
    { name: "lenglet", position: "defender", isCaptain: false },
    { name: "Alba", position: "defender", isCaptain: false },
    { name: "Roberto", position: "defender", isCaptain: false },
    { name: "Raketic", position: "midfielder", isCaptain: false },
    { name: "Seargio", position: "midfielder", isCaptain: false },
    { name: "Coutinho", position: "midfielder", isCaptain: false },
    { name: "Messi", position: "forward", isCaptain: true },
    { name: "Osman", position: "forward", isCaptain: false },
    { name: "suarez", position: "forward", isCaptain: false },
  ],
};

const teamName = document.getElementById("team");
const year = document.getElementById("year");
const headCoach = document.getElementById("head-coach");
const playerCards = document.getElementById("player-cards");
const players = document.getElementById("players");

teamName.textContent = footballTeam.team;
year.textContent = footballTeam.year;
headCoach.textContent = footballTeam.headCoach;

function renderPlayers(list) {
  playerCards.innerHTML = "";
  list.forEach((player) => {
    playerCards.innerHTML += `
      <div class="player-card">
        <h2>${player.isCaptain ? "(Captain) " : ""}${player.name}</h2>
        <p>Position: ${player.position}</p>
      </div>
    `;
  });
}

renderPlayers(footballTeam.players);

players.addEventListener("change", () => {
  const selectedPosition = players.value;
  const filteredPlayers =
    selectedPosition === "all"
      ? footballTeam.players
      : footballTeam.players.filter(
          (player) => player.position === selectedPosition
        );
  renderPlayers(filteredPlayers);
});
