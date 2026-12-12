const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let current = "X";
function handleClick(e) {
  const i = e.target.dataset.index;
  if (board[i] !== "") return;
  board[i] = current;
  e.target.textContent = current;
  e.target.classList.add(current.toLowerCase());
  current = current === "X" ? "O" : "X";
  statusText.textContent = `Player ${current}'s turn`;
}

function restart() {
  board = Array(9).fill("");
  current = "X";
  cells.forEach((c) => {
    c.textContent = "";
    c.className = "cell";
  });
  statusText.textContent = "Player X's turn";
}

cells.forEach((c) => c.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restart);
