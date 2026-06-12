console.log("Choice by nums->\n1.Rock\n2.Paper\n3.Scissors");

let value = ["Rock", "Paper", "Scissors"];

function getHumanChoice() {
  let choice = parseInt(prompt("Enter your choice-> "));
  return value[choice];
}

function getComputerChoice() {
  let randomChoices = Math.floor(Math.random() * 3);
  return value[randomChoices];
}

function playRound(humanChoice, computerChoice) {
  let playerPoints = 0;
  let computerPoints = 0;
  let playerWon = false;
  let tie = false;
  if (humanChoice === computerChoice) {
    console.log("Tie Round");
    tie = true;
  } else {
    if (humanChoice === value[0] && computerChoice === value[2]) {
      playerPoints += 10;
      playerWon = true;
    } else if (humanChoice === value[0] && computerChoice === value[1])
      computerPoints += 10;
    else if (humanChoice === value[1] && computerChoice === value[2])
      computerPoints += 10;
    else if (humanChoice === value[1] && computerChoice === value[0]) {
      playerPoints += 10;
      playerWon = true;
    } else if (humanChoice === value[2] && computerChoice === value[1]) {
      playerPoints += 10;
      playerWon = true;
    } else computerPoints += 10;
  }

  if (playerWon === true) console.log("Player won this round!!");
  else if (playerWon === false && tie === false) console.log("Computer won this round!!");
  tie = false;
  playerWon = false;
}


for(let i=0; i<5; i++) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
}
