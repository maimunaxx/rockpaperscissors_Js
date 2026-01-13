console.log("Hello World")


function getComputerChoice(){
    let choice= Math.round(Math.random()*3)
    if (choice===0){
        return  "rock"
    }
    else if (choice===1){
        return "paper"
    }
    else {
        return "scissors"
    }
}

function getHumanChoice(){
    let option=prompt("Enter either rock, paper or scissors")
    return option.toLowerCase().trim()
}

//console.log(getHumanChoice())

let humanScore=0
let computerScore=0

function playRound(humanChoice, computerChoice){
    if (humanChoice===computerChoice){
        console.log("Its a tie")
    }
    else if(humanChoice==="rock"){
        if(computerChoice==="scissors"){
            console.log("You win")
            humanScore++
        }
        else{
            console.log("You lose")
            computerScore++
        }
    }
    else if(humanChoice==="paper"){
        if(computerChoice==="rock"){
            console.log("You win")
            humanScore++
        }
        else{
            console.log("You lose")
            computerScore++
        }      
    }
    else if(humanChoice==="scissors"){
        if(computerChoice==="paper"){
            console.log("You win")
            humanScore++
        }
        else{
            console.log("You lose")
            computerScore++
        }
    }
}
const humanSelection=getHumanChoice()
const computerSelection=getComputerChoice()
console.log(computerSelection)

playRound(humanSelection,computerSelection)
