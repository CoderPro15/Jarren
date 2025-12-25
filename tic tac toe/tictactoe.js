//turn = 0 is x and turn = 1 is o
let player = 0;
let PlayerXscore = 0;
let PlayerOscore = 0;
let TieScore = 0;
let firstbutton = document.getElementById('button1');
let secondbutton = document.getElementById('button2');
let thirdbutton = document.getElementById('button3');
let fourthbutton = document.getElementById('button4');
let fifthbutton = document.getElementById('button5')
let sixthbutton = document.getElementById('button6');
let seventhbutton = document.getElementById('button7');
let eighthbutton = document.getElementById('button8');
let ninthbutton = document.getElementById('button9');
const buttons = document.querySelectorAll("button"); // selects all buttons
let 
//function that is called when a button is pressed
function turn(button) {
//
    if (button.textContent !== "") return;
     if (player === 0) {
        button.textContent = "X";
        player = 1;
        document.getElementById("playerTurn").textContent = "Turn: O";
    } else if (player === 1){
        button.textContent = "O";
        player = 0;
        document.getElementById("playerTurn").textContent = "Turn: X";

    }
    if (
    (firstbutton.innerText === "X" && secondbutton.innerText === "X" && thirdbutton.innerText === "X") ||
    (firstbutton.innerText === "X" && fourthbutton.innerText === "X" && seventhbutton.innerText === "X") ||
    (thirdbutton.innerText === "X" && sixthbutton.innerText === "X" && ninthbutton.innerText === "X") ||
    (seventhbutton.innerText === "X" && eighthbutton.innerText === "X" && ninthbutton.innerText === "X") ||
    (firstbutton.innerText === "X" && fifthbutton.innerText === "X" && ninthbutton.innerText === "X") ||
    (thirdbutton.innerText === "X" && fifthbutton.innerText === "X" && seventhbutton.innerText === "X") ||
    (fourthbutton.innerText === "X" && fifthbutton.innerText === "X" && sixthbutton.innerText === "X") ||
    (secondbutton.innerText === "X" && fifthbutton.innerText === "X" && eighthbutton.innerText === "X")
) {     PlayerXscore += 1;
        document.getElementById("XScore").textContent = "X Score:" + "" + PlayerXscore;
        document.getElementById("header").textContent = "X wins!";
        disableAllButtons();
        
    }
if (
    (firstbutton.innerText === "O" && secondbutton.innerText === "O" && thirdbutton.innerText === "O") ||
    (firstbutton.innerText === "O" && fourthbutton.innerText === "O" && seventhbutton.innerText === "O") ||
    (thirdbutton.innerText === "O" && sixthbutton.innerText === "O" && ninthbutton.innerText === "O") ||
    (seventhbutton.innerText === "O" && eighthbutton.innerText === "O" && ninthbutton.innerText === "O") ||
    (firstbutton.innerText === "O" && fifthbutton.innerText === "O" && ninthbutton.innerText === "O") ||
    (thirdbutton.innerText === "O" && fifthbutton.innerText === "O" && seventhbutton.innerText === "O") ||
    (fourthbutton.innerText === "O" && fifthbutton.innerText === "O" && sixthbutton.innerText === "O") ||
    (secondbutton.innerText === "O" && fifthbutton.innerText === "O" && eighthbutton.innerText === "O")
) {     PlayerOscore += 1;
        document.getElementById("OScore").textContent = "O Score:" + "" + PlayerOscore;
        document.getElementById("header").textContent = "O wins!";
        disableAllButtons();
    }


if (
  (firstbutton.innerText === "X" || firstbutton.innerText === "O") &&
  (secondbutton.innerText === "X" || secondbutton.innerText === "O") &&
  (thirdbutton.innerText === "X" || thirdbutton.innerText === "O") &&
  (fourthbutton.innerText === "X" || fourthbutton.innerText === "O") &&
  (fifthbutton.innerText === "X" || fifthbutton.innerText === "O") &&
  (sixthbutton.innerText === "X" || sixthbutton.innerText === "O") &&
  (seventhbutton.innerText === "X" || seventhbutton.innerText === "O") &&
  (eighthbutton.innerText === "X" || eighthbutton.innerText === "O") &&
  (ninthbutton.innerText === "X" || ninthbutton.innerText === "O")
) {
  TieScore += 1;
  document.getElementById("Tie").textContent = "Ties: " + TieScore;
  document.getElementById("header").textContent = "It's a Tie";
  disableAllButtons();
}




}
//this is called when someone wins so that play can't continue
function disableAllButtons() {
    firstbutton.disabled = true
    secondbutton.disabled = true
    thirdbutton.disabled = true
    fourthbutton.disabled = true
    fifthbutton.disabled = true
    sixthbutton.disabled = true
    seventhbutton.disabled = true
    eighthbutton.disabled = true
    ninthbutton.disabled = true
}
//when reset button is pressed
function reset() {
    firstbutton.innerText = "";
    secondbutton.innerText = "";
    thirdbutton.innerText = "";
    fourthbutton.innerText = "";
    fifthbutton.innerText = "";
    sixthbutton.innerText = "";
    seventhbutton.innerText = "";
    eighthbutton.innerText = "";
    ninthbutton.innerText = "";
    firstbutton.disabled = false
    secondbutton.disabled = false
    thirdbutton.disabled = false
    fourthbutton.disabled = false
    fifthbutton.disabled = false
    sixthbutton.disabled = false
    seventhbutton.disabled = false
    eighthbutton.disabled = false
    ninthbutton.disabled = false
    player = 0;
    document.getElementById("header").textContent = "Tic-Tac-Toe";


}