const choiceButtons = document.querySelectorAll(".choice");
const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");
const roundResult = document.getElementById("roundResult");
const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");
const resetButton = document.getElementById("resetButton");
const historyList = document.getElementById("historyList");

const choices = ["rock", "paper", "scissors"];

const labels = {
    rock: "Pierre ✊",
    paper: "Feuille ✋",
    scissors: "Ciseaux ✌️"
};

let playerScore = 0;
let computerScore = 0;

function getWinner(player, computer) {
    if (player === computer) {
        return "draw";
    }

    const playerWins =
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper");

    return playerWins ? "player" : "computer";
}

function playRound(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    const winner = getWinner(playerChoice, computerChoice);

    playerChoiceElement.textContent = labels[playerChoice];
    computerChoiceElement.textContent = labels[computerChoice];

    if (winner === "player") {
        playerScore += 1;
        roundResult.textContent = "Bravo ! Vous remportez cette manche.";
    } else if (winner === "computer") {
        computerScore += 1;
        roundResult.textContent = "Cette manche est remportée par l'ordinateur.";
    } else {
        roundResult.textContent = "Égalité ! Rejouons.";
    }

    updateScore();
    addHistory(playerChoice, computerChoice, winner);
}

function updateScore() {
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
}

function addHistory(player, computer, winner) {
    const item = document.createElement("li");
    let outcome = "Égalité";

    if (winner === "player") {
        outcome = "Vous avez gagné";
    } else if (winner === "computer") {
        outcome = "Ordinateur gagnant";
    }

    item.textContent =
        `${labels[player]} contre ${labels[computer]} — ${outcome}`;

    historyList.prepend(item);

    while (historyList.children.length > 5) {
        historyList.removeChild(historyList.lastElementChild);
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;

    updateScore();
    playerChoiceElement.textContent = "—";
    computerChoiceElement.textContent = "—";
    roundResult.textContent = "Score réinitialisé. À vous de jouer !";
    historyList.innerHTML = "";
}

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.dataset.choice);
    });
});

resetButton.addEventListener("click", resetGame);
