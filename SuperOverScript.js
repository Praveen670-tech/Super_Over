// Game state variables
let gameState = {
    currentTeam: 1,
    team1: {
        balls: 0,
        wickets: 0,
        runs: 0,
        inningsComplete: false
    },
    team2: {
        balls: 0,
        wickets: 0,
        runs: 0,
        inningsComplete: false
    },
    gameComplete: false,
    winner: null
};

// Possible outcomes for each ball
const ballOutcomes = ["0", "1", "2", "4", "6", "W", "WD", "NB"];

// Get description for each outcome
function getOutcomeDescription(outcome) {
    const descriptions = {
        "0": "No runs scored",
        "1": "1 run scored",
        "2": "2 runs scored",
        "4": "4 runs (Boundary)",
        "6": "6 runs (Sixer)",
        "W": "Wicket Lost",
        "WD": "Wide Ball",
        "NB": "No Ball"
    };
    return descriptions[outcome];
}

// Play a random ball
function playBall() {
    // Check if game is already complete
    if (gameState.gameComplete) {
        alert("Game Over! Click 'New Game' to play again.");
        return;
    }

    // Get current team data
    const currentTeam = gameState[`team${gameState.currentTeam}`];

    // Check if current team's innings is complete
    if (currentTeam.inningsComplete) {
        switchTeam();
        return;
    }

    // Increase ball count
    currentTeam.balls++;

    // Generate random outcome
    const outcome = ballOutcomes[Math.floor(Math.random() * ballOutcomes.length)];

    // Process the outcome
    processOutcome(outcome);

    // Update UI
    updateUI();

    // Check for innings end conditions
    checkInningsEnd();
}

// Process the ball outcome
function processOutcome(outcome) {
    const currentTeam = gameState[`team${gameState.currentTeam}`];

    if (outcome === "W") {
        // Wicket lost
        currentTeam.wickets++;
    } else if (outcome === "WD" || outcome === "NB") {
        // Wide or No Ball - counts as one run
        currentTeam.runs += 1;
    } else {
        // Regular runs
        currentTeam.runs += parseInt(outcome);
    }
}

// Check if innings should end
function checkInningsEnd() {
    const currentTeam = gameState[`team${gameState.currentTeam}`];
    const message = document.getElementById("message");
    const status = document.getElementById("gameStatus");

    // Condition 1: Innings ends if 2 wickets are lost
    if (currentTeam.wickets >= 2) {
        currentTeam.inningsComplete = true;
        currentTeam.balls = 6; // Force end of innings
        message.innerText = `😢 Team ${gameState.currentTeam} - 2 Wickets Lost!`;
        status.innerText = `Team ${gameState.currentTeam} Innings Complete: ${currentTeam.runs} Runs from ${currentTeam.balls} Balls`;
        return;
    }

    // Condition 2: Innings ends if 6 balls are bowled
    if (currentTeam.balls >= 6) {
        currentTeam.inningsComplete = true;
        message.innerText = `✅ Team ${gameState.currentTeam} Innings Complete!`;
        status.innerText = `Final Score: ${currentTeam.runs} Runs from ${currentTeam.balls} Balls`;
        return;
    }

    // Show current status
    message.innerText = `⚾ Team ${gameState.currentTeam} - Balls: ${currentTeam.balls}/6 | Runs: ${currentTeam.runs} | Wickets: ${currentTeam.wickets}/2`;
}

// Switch to next team
function switchTeam() {
    // If Team 1 just finished, Team 2 starts
    if (gameState.currentTeam === 1) {
        gameState.currentTeam = 2;
        document.getElementById("team1Section").classList.add("inactive");
        document.getElementById("team2Section").classList.remove("inactive");
        document.getElementById("message").innerText = "🔄 Team 2's Turn to Bat!";
        document.getElementById("gameStatus").innerText = "Team 2 needs " + (gameState.team1.runs + 1) + " runs to win";
    } else {
        // Both teams finished - determine winner
        determineWinner();
    }
}

// Determine the winner
function determineWinner() {
    gameState.gameComplete = true;

    const team1Runs = gameState.team1.runs;
    const team2Runs = gameState.team2.runs;

    const resultBox = document.getElementById("resultBox");
    const resultMessage = document.getElementById("resultMessage");
    const resultDetails = document.getElementById("resultDetails");
    const playBtn = document.getElementById("playBtn");

    resultBox.classList.remove("hidden");
    playBtn.disabled = true;

    if (team2Runs > team1Runs) {
        resultMessage.innerText = "🎉 Team 2 Wins!";
        resultDetails.innerText = `Team 2: ${team2Runs} Runs | Team 1: ${team1Runs} Runs\nVictory Margin: ${team2Runs - team1Runs} run(s)`;
    } else if (team1Runs > team2Runs) {
        resultMessage.innerText = "🎉 Team 1 Wins!";
        resultDetails.innerText = `Team 1: ${team1Runs} Runs | Team 2: ${team2Runs} Runs\nVictory Margin: ${team1Runs - team2Runs} run(s)`;
    } else {
        resultMessage.innerText = "🤝 It's a Tie!";
        resultDetails.innerText = `Both teams scored: ${team1Runs} Runs`;
    }
}

// Update the user interface
function updateUI() {
    // Update Team 1
    document.getElementById("team1Ball").innerText = gameState.team1.balls;
    document.getElementById("team1Wicket").innerText = gameState.team1.wickets;
    document.getElementById("team1Runs").innerText = gameState.team1.runs;

    // Update Team 2
    document.getElementById("team2Ball").innerText = gameState.team2.balls;
    document.getElementById("team2Wicket").innerText = gameState.team2.wickets;
    document.getElementById("team2Runs").innerText = gameState.team2.runs;
}

// Reset the game
function resetGame() {
    gameState = {
        currentTeam: 1,
        team1: {
            balls: 0,
            wickets: 0,
            runs: 0,
            inningsComplete: false
        },
        team2: {
            balls: 0,
            wickets: 0,
            runs: 0,
            inningsComplete: false
        },
        gameComplete: false,
        winner: null
    };

    document.getElementById("team1Section").classList.remove("inactive");
    document.getElementById("team2Section").classList.add("inactive");
    document.getElementById("resultBox").classList.add("hidden");
    document.getElementById("playBtn").disabled = false;

    updateUI();
    document.getElementById("message").innerText = "🏏 Super Over Started!";
    document.getElementById("gameStatus").innerText = "Team 1 is batting...";
}
