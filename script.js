let mode = null;
let player1Move = null;
let p1 = 0;
let p2 = 0;
let cpu = 0;
const rules = {
    rock: ["scissors", "lizard"],
    paper: ["rock", "spock"],
    scissors: ["paper", "lizard"],
    lizard: ["paper", "spock"],
    spock: ["scissors", "rock"]
};
document.getElementById("cpuBtn").addEventListener("click", () => {
    mode = "cpu";
    player1Move = null;
    document.getElementById("playArea").style.display = "block";
    document.getElementById("cpuScore").style.display = "inline";
    document.getElementById("p2Score").style.display = "none";
    resetScores();
    document.getElementById("result").textContent = "Mode: Player vs Computer";
});
document.getElementById("pvpBtn").addEventListener("click", () => {
    mode = "pvp";
    player1Move = null;
    document.getElementById("playArea").style.display = "block";
    document.getElementById("cpuScore").style.display = "none";
    document.getElementById("p2Score").style.display = "inline";
    resetScores();
    document.getElementById("result").textContent = "Mode: Player vs Player";
});
document.querySelectorAll(".choice").forEach(choice => {
    choice.addEventListener("click", () => {
        makeMove(choice.dataset.move);
    });
});
function makeMove(move) {
    if (mode === "cpu") {
        playerVsComputer(move);
    } else if (mode === "pvp") {
        playerVsPlayer(move);
    }
}
function playerVsComputer(playerMove) {
    let moves = Object.keys(rules);
    let computerMove = moves[Math.floor(Math.random() * moves.length)];
    let winner = decideWinner(playerMove, computerMove);
    if (winner === "Player 1 Wins!") {
        p1++;
        updateScores();
    } else if (winner === "Computer Wins!") {
        cpu++;
        updateScores();
    }
    document.getElementById("result").textContent = `You chose ${playerMove} | Computer chose ${computerMove} => ${winner}`;
}
function playerVsPlayer(move) {
    if (!player1Move) {
        player1Move = move;
        document.getElementById("result").textContent = "Player 1 chosen. Player 2, your turn!";
    } else {
        const player2Move = move;
        const winner = decideWinner(player1Move, player2Move);
        if (winner === "Player 1 Wins!") {
            p1++;
            updateScores();
        } else if (winner === "Player 2 Wins!") {
            p2++;
            updateScores();
        }
        document.getElementById("result").textContent = `Player 1 chose ${player1Move} | Player 2 chose ${player2Move} => ${winner}`;
        player1Move = null;
    }
}
function decideWinner(move1, move2) {
    if (move1 === move2) {
        return "It's a tie!";
    }
    if (rules[move1].includes(move2)) {
        return "Player 1 Wins!";
    }
    return (mode === "cpu") ? "Computer Wins!" : "Player 2 Wins!";
}
function updateScores() {
    document.getElementById("p1Score").textContent = `Player 1: ${p1}`;
    document.getElementById("p2Score").textContent = `Player 2: ${p2}`;
    document.getElementById("cpuScore").textContent = `Computer: ${cpu}`;
}
function resetScores() {
    p1 = 0;
    p2 = 0;
    cpu = 0;
    updateScores();
} 