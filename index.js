console.log("Hello World")
function getComputerChoice(){
    let choice= Math.round(Math.random()*2)
    if (choice==0){
        return  "rock"
    }
    else if (choice==1){
        return "paper"
    }
    else {
        return "scissor"
    }
}
console.log(getComputerChoice())

function getHumanChoice(){
    let option=prompt("Enter either rock, paper or scissors")
    return option
}
console.log(getHumanChoice())