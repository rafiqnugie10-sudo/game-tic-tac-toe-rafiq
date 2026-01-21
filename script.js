let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "❌";
let gameActive = true;

const statusText = document.getElementById("status");

function play(cell, index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.innerText = currentPlayer;

    // WARNA SIMBOL
    if (currentPlayer === "❌") {
        cell.style.color = "#ef4444"; // merah
    } else {
        cell.style.color = "#22c55e"; // hijau
    }

    if (checkWinner()) {
        statusText.innerText = `🎉 ${currentPlayer} MENANG!`;
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.innerText = "😐 SERI!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "❌" ? "⭕" : "❌";
    statusText.innerText = `Giliran: ${currentPlayer}`;
}

function checkWinner() {
    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return winPatterns.some(pattern => {
        return pattern.every(i => board[i] === currentPlayer);
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "❌";
    statusText.innerText = "Giliran: ❌";

    document.querySelectorAll(".cell").forEach(cell => {
        cell.innerText = "";
        cell.style.color = "white";
    });
}