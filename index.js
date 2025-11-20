let randomNumber;
let chances = 0;
let score = 0;
let timer = 30;
let timerInterval;

const userInput = document.getElementById("userInput");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");
const chanceDisplay = document.getElementById("chances");
const scoreDisplay = document.getElementById("score");

const gameArea = document.getElementById("gameArea");
const restartBtn = document.getElementById("restartBtn");
const checkBtn = document.getElementById("checkBtn");
const hintBtn = document.getElementById("hintBtn");

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
    const difficulty = document.getElementById("difficulty").value;

    if (difficulty === "easy") chances = 10;
    if (difficulty === "medium") chances = 7;
    if (difficulty === "hard") chances = 5;

    randomNumber = Math.floor(Math.random() * 100) + 1;
    timer = 30;

    chanceDisplay.textContent = chances;
    timerDisplay.textContent = timer;

    gameArea.classList.remove("hidden");
    message.textContent = "";

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;

        if (timer <= 0) endGame("⏳ Time’s up! You lost!");
    }, 1000);
}

checkBtn.addEventListener("click", () => {
    const guess = Number(userInput.value);

    if (!guess) {
        message.textContent = "⚠ Enter a valid number!";
        return;
    }

    chances--;
    chanceDisplay.textContent = chances;

    if (guess === randomNumber) {
        score += 10;
        scoreDisplay.textContent = score;
        endGame(`🎉 Correct! The number was ${randomNumber}.`);
    } 
    else if (guess > randomNumber) {
        message.textContent = "📉 Too high!";
        message.style.color = "yellow";
    }
    else {
        message.textContent = "📈 Too low!";
        message.style.color = "yellow";
    }

    if (chances <= 0) {
        endGame(`😢 Out of chances! Number was ${randomNumber}.`);
    }
});

hintBtn.addEventListener("click", () => {
    let hintRange = 10;
    let minHint = randomNumber - hintRange;
    let maxHint = randomNumber + hintRange;

    if (minHint < 1) minHint = 1;
    if (maxHint > 100) maxHint = 100;

    message.textContent = `💡 Hint: Number is between ${minHint} and ${maxHint}`;
});

restartBtn.addEventListener("click", () => location.reload());

function endGame(msg) {
    message.textContent = msg;
    checkBtn.disabled = true;
    hintBtn.disabled = true;
    clearInterval(timerInterval);
    restartBtn.classList.remove("hidden");
}
