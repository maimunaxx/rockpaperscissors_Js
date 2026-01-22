//a function to get the computer choice based on random chance
function getComputerChoice() {
    let choice = Math.round(Math.random() * 3)
    if (choice === 0) {
        return "rock"
    }
    else if (choice === 1) {
        return "paper"
    }
    else {
        return "scissors"
    }
}

let humanScore = 0
let computerScore = 0
const scores = document.querySelector("#scoreboard")
  const winningMap={
        rock:"scissors",
        paper:"rock",
        scissors:"paper",
    }

function updateUI(humanChoice, computerChoice) {
    scores.innerHTML = `Your choice: ${humanChoice} <br>
    Computer Choice : ${computerChoice} <br>
    Score- You: ${humanScore} | Computer: ${computerScore} `
}

function playRound(humanChoice, computerChoice){
        if (humanChoice === computerChoice) {
        scores.textContent = "Its a tie"
    }
    else if(computerChoice===winningMap[humanChoice]){
        humanScore++
        
    }
    else{
        computerScore++
        
    }
    updateUI(humanChoice, computerChoice)
  
}
/*
function playRoundd(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        scores.textContent = "Its a tie"
        updateUI(humanChoice, computerChoice)
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "scissors") {
            humanScore++

        }
        else {
            scores.textContent = "You lose"
            computerScore++
        }
        updateUI(humanChoice, computerChoice)
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            scores.textContent = "You win"
            humanScore++
        }
        else {
            scores.textContent = "You lose"
            computerScore++
        }
        updateUI(humanChoice, computerChoice)
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            scores.textContent = "You win"
            humanScore++
        }
        else {
            scores.textContent = "You lose"
            computerScore++
        }
        updateUI(humanChoice, computerChoice)
    }


}
    */

//for (let i = 0; i < 5; i++) {
const buttonsNew=document.querySelectorAll("button")
buttonsNew.forEach(button => {
    
button.addEventListener("click", (event)=>{
    const humanSelection=event.target.dataset.choice
    const computerSelection=getComputerChoice()
    playRound(humanSelection, computerSelection)
    if (humanScore == 5) {
        scores.textContent = "The winner is you! \nReload to go for another match against the computer"
    }
    else if (computerScore == 5) {
        scores.textContent = "You lost! \nReload to go for another match against the computer"
    }
    if (computerScore == 5 || humanScore == 5) {
        buttonsNew.forEach(button => {
            button.disabled = true

        })
    }
})
})
/*
const buttonOne = document.querySelector("#rock")
buttonOne.addEventListener("click", () => {
    const humanSelection = "rock"
    const computerSelection = getComputerChoice()
    console.log(computerSelection)
    playRound(humanSelection, computerSelection)
    if (humanScore == 5) {
        scores.innerHTML = "The winner is you"
    }
    else if (computerScore == 5) {
        scores.textContent = "You lost"
    }
    if (computerScore == 5 || humanScore == 5) {
        buttons.forEach(button => {
            button.disabled = true

        })
    }
})
const buttonTwo = document.querySelector("#paper")
buttonTwo.addEventListener("click", () => {
    const humanSelection = "paper".toLowerCase()
    const computerSelection = getComputerChoice()
    console.log(computerSelection)
    playRound(humanSelection, computerSelection)
    if (humanScore == 5) {
        scores.innerHTML = "The winner is you"
    }
    else if (computerScore == 5) {
        scores.textContent = "You lost"
    }
    if (computerScore == 5 || humanScore == 5) {
        buttons.forEach(button => {
            button.disabled = true

        })
    }
})


const buttonThree = document.querySelector("#scissors")
buttonThree.addEventListener("click", () => {
    const humanSelection = "scissors".toLowerCase()
    const computerSelection = getComputerChoice()
    console.log(computerSelection)
    playRound(humanSelection, computerSelection)
    if (humanScore == 5) {
        scores.innerHTML = "The winner is you"
    }
    else if (computerScore == 5) {
        scores.textContent = "You lost"

    }
    if (computerScore == 5 || humanScore == 5) {
        buttons.forEach(button => {
            button.disabled = true

        })
        scores.innerHTML="Reload the page to play again"
    }
})


const buttons = document.querySelectorAll("button")
*/