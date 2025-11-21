// Variabler

let playerName = '';
let playerScore = 0;
let currentScore = 0;
let currentRound = [];
let totalRounds = 1;

/* skapar ett random nummer ifrån math.random som kommer returna 1-6 som en tärning */
function diceRoll() {
    return 1 + Math.floor(Math.random() * 6);
}

// tar fram diven scene_title från HTML och visar den i ett block
const input = document.getElementById("input_name");
const button = document.getElementById("btn_start_game");

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});

document.getElementById("scene_title").style.display = 'block';

/* Här är ett object som tar och visar upp alla html id som ska visas när render game startar 
har även en return som använder sig av min math.random som randomiserar namnet på mina dices igenom att ta 
numret som jag får ut och slår ihop det med <img src="dice/dice-' + (randomiserade nummret) + '.png class="dice"/>*/
const renderGame = () => {
    document.getElementById("player_score").innerHTML = playerScore;
    document.getElementById("current_score").innerHTML = currentScore;
    document.getElementById("total_rounds").innerHTML = totalRounds;
    document.getElementById("currentRound").innerHTML = currentRound.map(val => {
        return '<img src="dice/dice-' + val + '.png" class="dice" />';
    }).join('');
}
// här är min reset game knapp som nollställer allt när man trycker på new game
const resetGame = () => {
    playerScore = 0;
    currentScore = 0;
    currentRound = [];
    totalRounds = 1;

}

// Title scene
const btnStartGame = document.getElementById("btn_start_game");

btnStartGame.addEventListener('click', () => {
    playerName = document.getElementById("input_name").value;
    console.log('playerName', playerName);
    document.getElementById("player_name").innerHTML = playerName;

    renderGame();
    document.getElementById("scene_title").style.display = 'none';
    document.getElementById("scene_game").style.display = 'block';
});

// Game scene
const btnRollDice = document.getElementById("btn_roll_dice");
const btnFreeze = document.getElementById("btn_freeze");
const btnReset = document.getElementById("btn_reset");

btnReset.addEventListener('click', () => {
    resetGame();
    renderGame();
})


btnRollDice.addEventListener('click', () => {
    const value = diceRoll();
    currentRound.push(value);
    currentScore = currentRound.reduce((prev, curr) => {
        return prev + curr;
    }, 0);

    if (value == 1) {
        currentScore = 0;
    }
    renderGame();
    if (value == 1) {
        currentRound = [];
        totalRounds++;
    }
})

btnFreeze.addEventListener('click', () => {
    playerScore += currentScore;
    currentScore = 0;
    currentRound = [];
    totalRounds++;

    if (playerScore >= 100) {
        alert("du vann")
        resetGame();
    }

    renderGame();
})
