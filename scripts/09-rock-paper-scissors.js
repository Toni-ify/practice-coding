let score = JSON.parse(localStorage.getItem("score"));

if (score === null) {
  score = {
    ties: 0,
    wins: 0,
    loses: 0,
  };
}

updateScoreElement();

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  const playerImage = getImage(playerMove);
  const computerImage = getImage(computerMove);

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
  ).innerHTML = `You ${playerImage}  ${computerImage}Computer .`;
}

function getImage(move) {
  let playerImage = "";

  if (move === "rock") {
    playerImage = "✊";
  } else if (move === "paper") {
    playerImage = "✋";
  } else if (move === "scissors") {
    playerImage = "✌️";
  }

  return playerImage;
}

function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = ` Wins: ${score.wins}, Loses: ${score.loses}, Ties: ${score.ties}`;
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
