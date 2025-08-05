let score = JSON.parse(localStorage.getItem("score"));

if (score === null) {
  score = {
    ties: 0,
    wins: 0,
    loses: 0,
  };
}

updateScoreElement();

const rockButtonElement = document.querySelector(".js-rock-button");
const paperButtonElement = document.querySelector(".js-paper-button");
const scissorsButtonElement = document.querySelector(".js-scissors-button");
const resetButtonElement = document.querySelector(".js-reset-score-button");
const autoButtonElement = document.querySelector(".js-auto-play-button");

rockButtonElement.addEventListener("click", () => {
  playGame("rock");
});

paperButtonElement.addEventListener("click", () => {
  playGame("paper");
});

scissorsButtonElement.addEventListener("click", () => {
  playGame("scissors");
});

resetButtonElement.addEventListener("click", () => {
  score.ties = 0;
  score.wins = 0;
  score.loses = 0;
  updateScoreElement();
  clearResultMove();
});

autoButtonElement.addEventListener("click", () => {
  autoPlayGame();
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (computerMove === playerMove) {
    result = "Its a tie.";
  } else if (computerMove === "rock" && playerMove === "paper") {
    result = "You win.";
  } else if (computerMove === "paper" && playerMove === "scissors") {
    result = "You win.";
  } else if (computerMove === "scissors" && playerMove === "rock") {
    result = "You win.";
  } else {
    result = "You lose.";
  }

  if (result === "Its a tie.") {
    score.ties += 1;
  } else if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.loses += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = `${result}`;

  document.querySelector(
    ".js-moves"
  ).innerHTML = `You   <img src="images/${playerMove}-image.jpg" class="image" />   <img src="images/${computerMove}-image.jpg" class="image" />Computer .`;
}

function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = ` Wins: ${score.wins}, Loses: ${score.loses}, Ties: ${score.ties}`;
}

function clearResultMove() {
  document.querySelector(".js-result").innerHTML = "";

  document.querySelector(".js-moves").innerHTML = "";
}

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = "";

  if (randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3) {
    computerMove = "scissors";
  }

  return computerMove;
}

function autoPlay() {
  const playerMove = pickComputerMove();
  playGame(playerMove);
  // console.log(`You picked: ${playerMove}, Computer picked: ${computerMove}`);
}

let intervalId;
function autoPlayGame() {
  const name = autoButtonElement.innerText;

  if (name === "Auto Play") {
    intervalId = setInterval(autoPlay, 1000);
    autoButtonElement.innerText = "Stop Play";
  } else {
    clearInterval(intervalId);

    autoButtonElement.innerText = "Auto Play";
  }
  console.log(autoButtonElement.innerText);
}
