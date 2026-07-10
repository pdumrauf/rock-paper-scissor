const rock = "rock"
const paper = "paper"
const scissors = "scissors"

function playGame() {
  let humanScore = 0
  let computerScore = 0
  let rounds = 5

  for (let i = 0; i < rounds; i++) {
    const humanSelection = getHumanChoice()
    const computerSelection = getComputerChoice()
    playRound(humanSelection, computerSelection)
  }

  if (humanScore > computerScore) {
    console.log("YOU WON!")
  } else if (computerScore > humanScore) {
    console.log("YOU LOSE")
  } else {
    console.log("IT'S A TIE, PLAY AGAIN! ")
  }

  function playRound(humanChoice, computerChoice) {
    if (
      (humanChoice === rock && computerChoice === rock) ||
      (humanChoice === paper && computerChoice === paper) ||
      (humanChoice === scissors && computerChoice === scissors)
    ) {
      console.log(`it's a tie`)
    } else if (
      (humanChoice === rock && computerChoice === scissors) ||
      (humanChoice === paper && computerChoice === rock) ||
      (humanChoice === scissors && computerChoice === paper)
    ) {
      humanScore += 1
      console.log(`You win! ${humanChoice} beats ${computerChoice}`)
      console.log("humanScore", humanScore)
    } else if (
      (humanChoice === rock && computerChoice === paper) ||
      (humanChoice === paper && computerChoice === scissors) ||
      (humanChoice === scissors && computerChoice === rock)
    ) {
      computerScore += 1
      console.log(`You lose! ${humanChoice} beats ${computerChoice}`)
      console.log("computerScore", computerScore)
    }
  }
}

playGame()

function getComputerChoice() {
  const compuChoice = Math.floor(Math.random() * 3) + 1
  if (compuChoice === 1) {
    console.log(`compu: ${rock}`)
    return rock
  } else if (compuChoice === 2) {
    console.log(`compu: ${paper}`)
    return paper
  } else {
    console.log(`compu: ${scissors}`)
    return scissors
  }
}

function getHumanChoice() {
  const userChoice = prompt(
    "Play! Enter rock, paper or scissors:",
  ).toLowerCase()
  console.log("user:", userChoice)
  return userChoice
}
