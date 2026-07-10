const rock = "rock"
const paper = "paper"
const scissors = "scissors"

let humanScore = 0
let computerScore = 0

function getComputerChoice() {
  const compuChoice = Math.floor(Math.random() * 3) + 1
  if (compuChoice === 1) {
    return rock
  } else if (compuChoice === 2) {
    return paper
  } else {
    return scissors
  }
}

function getHumanChoice() {
  const userChoice = prompt("Play! Enter rock, paper or scissors:")
  return userChoice.toLowerCase()
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "tie"
  } else if (
    (humanChoice === rock && computerChoice === scissors) ||
    (humanChoice === paper && computerChoice === rock) ||
    (humanChoice === scissors && computerChoice === paper)
  ) {
    humanScore++
    console.log(`You win! ${humanChoice} beats ${computerChoice}`)
  } else if (
    (humanChoice === rock && computerChoice === paper) ||
    (humanChoice === paper && computerChoice === scissors) ||
    (humanChoice === scissors && computerChoice === rock)
  ) {
    computerScore++
    console.log(`You lose! ${humanChoice} beats ${computerChoice}`)
  }
}

function playGame() {
  let round
  let roundReult

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice()
    const computerSelection = getComputerChoice()
    round = i + 1

    console.log("Round: ", round)
    console.log("Human choice: ", humanSelection)
    console.log("Computer choice: ", computerSelection)

    roundResult = playRound(humanSelection, computerSelection)

    if (roundResult === "tie") {
      i--
      console.log("it's a tie, play again")
    }

    console.log("Human score is: " + humanScore)
    console.log("Computer score is: " + computerScore)
  }

  if (humanScore > computerScore) {
    console.log("You won!")
  } else if (computerScore > humanScore) {
    console.log("You lose...")
  }
}

playGame()
