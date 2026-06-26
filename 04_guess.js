// const { useId } = require("react");

let random = parseInt(Math.random() * 100 + 1);
console.log(random)

let userInput = document.querySelector(".guess_data");
let submit = document.querySelector("#subt");
let guessSlot = document.querySelector(".previous_guess");
let remaining = document.querySelector(".remaining_guess");

let startOver = document.querySelector(".guess_paras");

let lowOrHi = document.querySelector(".lowOrHi");

let playGame = true;
let p = document.createElement("p");
let numGuess = 1;
let preGuess = [];

if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();
    let guess = parseInt(userInput.value);
    console.log(guess);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert(`Please write number, it is not number : ${guess}`);
  } else if (guess < 0) {
    alert("number is less than 0 is not valid");
  } else if (guess > 100) {
    alert("number is Grather than 100 is not valid");
  } else {
    // preGuess.push(guess);
    if (numGuess > 10) {
      displayGuess(guess);
      displayMessage(`The random number was : ${random} `);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}
function checkGuess(guess) {
  if (guess === random) {
    displayMessage("You guesses is right");
    endGame();
  } else if (guess > random) {
    displayMessage("You guessed Too High");
  } else if (guess < random) {
    displayMessage("You guessed Too Low");
  }
}
function displayGuess(guess) {
  userInput.value = "";
  guessSlot.innerHTML += `${guess}, `;
  numGuess++;
  remaining.innerHTML = `${11 - numGuess}`;
}
function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = `<h2 id="startGame">Start new game</h2>`;
  startOver.appendChild(p);
  playGame = false;
  startGame();
}
function startGame() {
  let newGameButton = document.querySelector("#startGame");
  newGameButton.classList.add("button-style");
  //   newGameButton.style.backgroundColor = "Yellow"
  //   newGameButton.style.color = "Blue"
  //   // newGameButton.style.textAligh = "center"
  //   newGameButton.style.display = "block"
  //   // newGameButton.style.cursor = "pointer"
  //   newGameButton.style.padding = "10px";
  // newGameButton.style.borderRadius = "8px";
  // newGameButton.style.cursor = "pointer";
  // newGameButton.style.textAlign = "center";
  // newGameButton.style.hover = "scale(1.2)";

  newGameButton.addEventListener("click", function (e) {
    random = parseInt(Math.random() * 100 + 1);
    numGuess = 1;
    preGuess = [];
    guessSlot.innerHTML = "";
    remaining.innerHTML = `${11 - numGuess}`;
    userInput.removeAttribute("disabled");
    startOver.removeChild(p);
    playGame = true;
  });
}
