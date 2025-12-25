function multiply() {
  let num1 = document.getElementById("num1m").value;
  let num2 = document.getElementById("num2m").value;


  num1 = Number(num1);
  num2 = Number(num2);

  let result = num1 * num2;

  document.getElementById("resultmultiply").textContent =
    "The result is: " + result;
}
function add() {
  let num1 = document.getElementById("num1a").value;
  let num2 = document.getElementById("num2a").value;


  num1 = Number(num1);
  num2 = Number(num2);

  let result = num1 + num2;

  document.getElementById("resultaddition").textContent =
    "The result is: " + result;

}
function substract() {
  let num1 = document.getElementById("num1s").value;
  let num2 = document.getElementById("num2s").value;


  num1 = Number(num1);
  num2 = Number(num2);

  let result = num1 - num2;

  document.getElementById("resultsubtraction").textContent =
    "The result is: " + result;
}
function divide() {
  let num1 = document.getElementById("num1d").value;
  let num2 = document.getElementById("num2d").value;


  num1 = Number(num1);
  num2 = Number(num2);

  let result = num1 / num2;

  document.getElementById("resultdivision").textContent =
    "The result is: " + result;
}
