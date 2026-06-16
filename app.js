let value = ["Rock", "Paper", "Scissors"];
let playerPoints = 0;
let computerPoints = 0;

const images = {
	Rock: "images/rocks.png",
	Paper: "images/paper.png",
	Scissors: "images/scissor.png"
};

const buttons = document.querySelectorAll("#choice-container button");

const playerShowImg = document.querySelector("#player-choice");
const compShowImg = document.querySelector("#computer-choice");




buttons.forEach((button) => {
	button.addEventListener("click", () => {
		const humanSelection = button.textContent.trim();
		const computerSelection = getComputerChoice();

		playerShowImg.src = images[humanSelection];
		playerShowImg.alt = humanSelection;

		compShowImg.src = images[computerSelection];
		compShowImg.alt = computerSelection;

		playRound(humanSelection, computerSelection);
	});
});

function getComputerChoice() {
	let randomChoices = Math.floor(Math.random() * 3);
	return value[randomChoices];
}

function playRound(humanChoice, computerChoice) {
	let playerWon = false;
	let playRound = 1;
	let tie = false;
	if (playRound !== 5) {
		if (humanChoice === computerChoice) {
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
		
	}
	if (playerWon === true) console.log("Player won this round!!");
	else if (playerWon === false && tie === false)
		console.log("Computer won this round!!");
	tie = false;
	playerWon = false;
}