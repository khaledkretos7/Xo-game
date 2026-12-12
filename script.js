const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let current = "X";
let gameOver = false;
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
    statusText.textContent = `Player ${current} wins!`;
    return;
  }

  if (!board.includes("")) {
    gameOver = true;
    if (line) {
      gameOver = true;
      line.forEach((i) => cells[i].classList.add("win"));
      statusText.textContent = `Player ${current} wins!`;
      return;
    }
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
