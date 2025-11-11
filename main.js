"use strict"
alert("Welcome to a Rock Paper Scissors game!!!")
let ComputerScore = 0;
let GamerScore = 0;
let ComputerChoice = "";
let GamerChoice = "";
let random = 0;
let result = "";
const list = ["rock", "paper", "scissors"]
while (ComputerScore < 3 && GamerScore < 3){
    result = ""
    GamerChoice = prompt("Your choice: ")
    random = Math.floor(Math.random() * 3)
    ComputerChoice = list[random]
    if (!list.includes(GamerChoice)){
        result = "Write a true value!"
    }else if (ComputerChoice == GamerChoice){
        result = "tie";
    }else if (ComputerChoice == "rock"){
        if (GamerChoice == "paper"){
            GamerScore += 1;
        }else{
            ComputerScore += 1;
        }
    }else if (ComputerChoice == "paper"){
        if (GamerChoice == "rock"){
            ComputerScore += 1;
        }else{
            GamerChoice += 1;
        }
    }else{
        if (GamerChoice == "paper"){
            ComputerScore += 1;
        }else{
            GamerScore += 1;
        }
    }
    if (result == "tie"){
        alert(
            result + "\nComputer: " + ComputerScore + "\nGamer: " + GamerScore
        )
    }else if (result == ""){
        alert(
            "Computer chose: " + ComputerChoice + "\nComputer: "+ ComputerScore + "\nGamer: "+ GamerScore
        )
    }else{
        alert(result)
    }
}
if (ComputerScore == 3){
    alert("COMPUTER WON!!!")
}else{
    alert("GAMER WON!!!")
}