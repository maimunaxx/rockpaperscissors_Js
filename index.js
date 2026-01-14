console.log("Hello World")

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
//function to prompt the user to input one choice
function getHumanChoice() {
    let option = prompt("Enter either rock, paper or scissors")
    return option.toLowerCase().trim()
}

//console.log(getHumanChoice())

//function to play the entire game for 5 rounds and determines a winner at the end
function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("Its a tie")
        }
        else if (humanChoice === "rock") {
            if (computerChoice === "scissors") {
                console.log("You win")
                humanScore++
            }
            else {
                console.log("You lose")
                computerScore++
            }
        }
        else if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                console.log("You win")
                humanScore++
            }
            else {
                console.log("You lose")
                computerScore++
            }
        }
        else if (humanChoice === "scissors") {
            if (computerChoice === "paper") {
                console.log("You win")
                humanScore++
            }
            else {
                console.log("You lose")
                computerScore++
            }
        }


    }
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        console.log(computerSelection)
        playRound(humanSelection, computerSelection)

    }
    if (humanScore > computerScore) {
        console.log("Yay! You are the proper winner of this game")
    }
    else if (humanScore === computerScore) {
        console.log("Its a tie")
    }
    else {
        console.log("Oops! Better luck next time")
    }
}

playGame()