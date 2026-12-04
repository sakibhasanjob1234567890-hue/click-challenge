
// Score Element Select
const stats = document.querySelector('.stats');

// Timer Element Select
const timer = document.querySelector('.timer');

// Start Button Select
const btnStart = document.querySelector('button[name=start]');

// Click Button Select
const btnClick = document.querySelector('button[name=click]');

// Message Element Select
const message = document.querySelector('.message');


// Game Settings
const winScore = 10;
const gameTime = 2;


// Game Variables
let count = 0;
let timeLeft = gameTime;
let interval = null;
let gameRunning = false;


// Start Game Function
function startGame() {

    // Previous Timer Stop
    clearInterval(interval);

    // Reset Variables
    count = 0;
    timeLeft = gameTime;
    gameRunning = true;

    // Update HTML
    stats.innerText = count;
    timer.innerText = timeLeft.toFixed(2);

    // Button Update
    btnStart.disabled = true;
    btnClick.disabled = false;

    // Message Update
    message.innerText = "Game Started!";


    // Game Start Time
    const startTime = Date.now();

    // Timer Start
    interval = setInterval(function () {

        // Calculate Remaining Time
        timeLeft = gameTime - (Date.now() - startTime) / 1000;

        // Timer Update
        timer.innerText = Math.max(0, timeLeft).toFixed(2);


        // Check Time
        if (timeLeft <= 0) {

            // Stop Timer
            clearInterval(interval);

            // Stop Game
            gameRunning = false;

            // Button Update
            btnClick.disabled = true;
            btnStart.disabled = false;


            // Win or Lose Check
            if (count >= winScore) {

                message.innerText = "You Win! 🎉";

            } else {

                message.innerText = "You Lose! 😢";

            }

        }

    }, 10);

}


// Click Game Function
function clickGame() {

    if (gameRunning) {

        // Increase Score
        count++;

        // Update Score
        stats.innerText = count;


        // Check Winning Score
        if (count >= winScore) {

            // Stop Timer
            clearInterval(interval);

            // Stop Game
            gameRunning = false;

            // Button Update
            btnClick.disabled = true;
            btnStart.disabled = false;

            // Win Message
            message.innerText = "You Win! 🎉";

        }

    }

}


// Start Button Event
btnStart.addEventListener('click', startGame);

// Click Button Event
btnClick.addEventListener('click', clickGame);
