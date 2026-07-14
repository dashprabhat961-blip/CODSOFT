const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const human = "X";
const ai = "O";

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
cells.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

restartBtn.addEventListener("click", restartGame);
function playerMove(event){

    const index = event.target.dataset.index;

    if(board[index] !== "" || gameOver){
        return;
    }

    board[index] = human;
    event.target.textContent = human;

    if(checkWinner(board,human)){
        statusText.textContent = "You Win! 🎉";
        gameOver = true;
        return;
    }

    if(board.every(cell => cell !== "")){
        statusText.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }

    statusText.textContent = "AI Thinking...";

    setTimeout(aiMove,500);

}
function aiMove() {

    let bestScore = -Infinity;
    let bestMove;

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            board[i] = ai;

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    board[bestMove] = ai;

    cells[bestMove].textContent = ai;

    if (checkWinner(board, ai)) {

        statusText.textContent = "AI Wins! 🤖";

        gameOver = true;

        return;
    }

    if (board.every(cell => cell !== "")) {

        statusText.textContent = "It's a Draw!";

        gameOver = true;

        return;
    }

    statusText.textContent = "Your Turn";

}
function checkWinner(currentBoard, player) {

    return winPatterns.some(pattern => {

        return pattern.every(index => currentBoard[index] === player);

    });

}
function restartGame() {

    board = ["","","","","","","","",""];

    gameOver = false;

    statusText.textContent = "Your Turn";

    cells.forEach(cell => {

        cell.textContent = "";

    });

}
function minimax(board, depth, isMaximizing) {

    if (checkWinner(board, ai))
        return 10 - depth;

    if (checkWinner(board, human))
        return depth - 10;

    if (board.every(cell => cell !== ""))
        return 0;

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < board.length; i++) {

            if (board[i] === "") {

                board[i] = ai;

                let score = minimax(board, depth + 1, false);

                board[i] = "";

                bestScore = Math.max(score, bestScore);

            }

        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < board.length; i++) {

            if (board[i] === "") {

                board[i] = human;

                let score = minimax(board, depth + 1, true);

                board[i] = "";

                bestScore = Math.min(score, bestScore);

            }

        }

        return bestScore;

    }

}