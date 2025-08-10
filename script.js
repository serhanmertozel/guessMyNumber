'use strict';
//beginner project

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function(message) {
    document.querySelector(".message").textContent = message;
}

document.querySelector(".again").addEventListener("click", function() {
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").textContent = "?";
    document.querySelector(".number").style.width = "15rem";
    score = 20;
    document.querySelector(".score").textContent = score;
    document.querySelector(".guess").value = "";
    document.querySelector(".message").textContent = "Start guessing...";
    secretNumber = Math.trunc(Math.random() * 20) + 1;
})

document.querySelector(".check").addEventListener("click", () => {
    const guess = Number(document.querySelector(".guess").value);

    if (!guess) {
        displayMessage("⛔ No number entered!");
    }
    else if (guess === secretNumber) {
        document.querySelector(".number").textContent = secretNumber;

        displayMessage("🎉 Correct Number!");

        document.querySelector("body").style.backgroundColor = "#60b347";
        
        document.querySelector(".number").style.width = "30rem";

        if (score > highscore) {
            highscore = score;
            document.querySelector(".highscore").textContent = highscore;
        }
    }
    else {
        score--;
        document.querySelector(".score").textContent = score;
        if (score > 0) {
            displayMessage(guess > secretNumber ? "⬆️ Too high." : "⬇️ Too low.");
        }
        else {
            displayMessage("💥 You lost.");
        }
    }
})
