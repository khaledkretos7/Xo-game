const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let current = "X";
let gameOver = false;
const scores = { X: 0, O: 0, draw: 0 };
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-draw"),
};

function addScore(key) {
  scores[key]++;
  scoreEls[key].textContent = scores[key];
}
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinningLine() {
  return WIN_LINES.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
  );
}
function handleClick(e) {
  const i = e.target.dataset.index;
  if (board[i] !== "" || gameOver) return;
  board[i] = current;
  e.target.textContent = current;
  e.target.classList.add(current.toLowerCase());

  const line = getWinningLine();
  if (line) {
    gameOver = true;
    line.forEach((i) => cells[i].classList.add("win"));
    addScore(current);
    statusText.textContent = `Player ${current} wins!`;
    return;
  }

  if (!board.includes("")) {
    gameOver = true;
    addScore("draw");
    statusText.textContent = "It's a draw!";
    return;
  }

  current = current === "X" ? "O" : "X";
  statusText.textContent = `Player ${current}'s turn`;
}
function restart() {
  board = Array(9).fill("");
  current = "X";
  gameOver = false;
  cells.forEach((c) => {
    c.textContent = "";
    c.className = "cell";
  });
  statusText.textContent = "Player X's turn";
}
cells.forEach((c) => c.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restart);
const resetBtn = document.getElementById("reset");

function resetScores() {
  scores.X = scores.O = scores.draw = 0;
  Object.keys(scores).forEach((k) => (scoreEls[k].textContent = 0));
  restart();
}

resetBtn.addEventListener("click", resetScores);
