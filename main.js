let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const randomNumber = Math.random();
    
    if (randomNumber < 1/3) {
        return "rock";
    } else if (randomNumber < 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice) {
    const computerChoice = getComputerChoice();
    let result = "";

    if (humanChoice === computerChoice) {
        result = `It's a tie! Both chose ${humanChoice}`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        result = `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        result = `You lose! ${computerChoice} beats ${humanChoice}`;
    }

    updateResults(result);
    updateScore();
    checkWinner();
}

function updateResults(message) {
    const results = document.getElementById("results");
    results.textContent = message;
}

function updateScore() {
    const score = document.getElementById("score");
    score.textContent = `Score — You: ${humanScore}, Computer: ${computerScore}`;
}

function checkWinner() {
    if (humanScore === 5) {
        updateResults("Congratulations! You won the game!");
        disableButtons();
    } else if (computerScore === 5) {
        updateResults("Sorry! The computer won the game!");
        disableButtons();
    }
}

function disableButtons() {
    document.getElementById("rock").disabled = true;
    document.getElementById("paper").disabled = true;
    document.getElementById("scissors").disabled = true;
}

document.getElementById("rock").addEventListener("click", function () {
    playRound("rock");
});
document.getElementById("paper").addEventListener("click", function () {
    playRound("paper");
});
document.getElementById("scissors").addEventListener("click", function () {
    playRound("scissors");
});

updateScore();